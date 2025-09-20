import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js"

// placing user order from frontend
const placeOrder = async (req, res) => {
    try {
        console.log('Received order request:', req.body);
        console.log('User ID from auth middleware:', req.body.userId);

        // Validate required fields
        if (!req.body.items || !req.body.amount || !req.body.address) {
            console.log('Missing required fields:', {
                items: !!req.body.items,
                amount: !!req.body.amount,
                address: !!req.body.address
            });
            return res.status(400).json({ 
                success: false, 
                message: "Missing required fields: items, amount, or address" 
            });
        }

        // Validate address fields
        const requiredAddressFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipcode', 'country', 'phone'];
        const missingFields = requiredAddressFields.filter(field => !req.body.address[field]);
        if (missingFields.length > 0) {
            console.log('Missing address fields:', missingFields);
            return res.status(400).json({ 
                success: false, 
                message: `Missing required address fields: ${missingFields.join(', ')}` 
            });
        }

        // Validate items array
        if (!Array.isArray(req.body.items) || req.body.items.length === 0) {
            console.log('Invalid items array:', req.body.items);
            return res.status(400).json({
                success: false,
                message: "Invalid or empty items array"
            });
        }

        // Validate amount
        if (typeof req.body.amount !== 'number' || req.body.amount <= 0) {
            console.log('Invalid amount:', req.body.amount);
            return res.status(400).json({
                success: false,
                message: "Invalid amount"
            });
        }

        // Check if user exists
        const user = await userModel.findById(req.body.userId);
        if (!user) {
            console.log('User not found:', req.body.userId);
            return res.status(404).json({
                success: false,
                message: "User not found. Please login again."
            });
        }

        console.log('Creating new order with data:', {
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            paymentMethod: req.body.paymentMethod || 'cod'
        });

        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            paymentMethod: req.body.paymentMethod || 'cod',
            payment: req.body.paymentMethod === 'cod' ? true : false,
            status: "Food Processing"
        });
        
        await newOrder.save();
        console.log('Order saved successfully:', newOrder._id);

        // Clear user's cart
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });
        console.log('User cart cleared');

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            orderId: newOrder._id
        });

    } catch (error) {
        console.error("Order placement error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Failed to place order. Please try again." 
        });
    }   
}

const verifyOrder = async (req, res) => {
    const { orderId, success } = req.body;
    try {
        if (!orderId) {
            return res.status(400).json({
                success: false,
                message: "Order ID is required"
            });
        }

        if (success === "true") {
            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            res.json({ success: true, message: "Payment verified successfully" });
        } else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({ success: false, message: "Payment verification failed" });
        }
    } catch (error) {
        console.error("Order verification error:", error);
        res.status(500).json({ success: false, message: "Error verifying order" });
    }
}

// user orders for frontend
const userOrders = async (req, res) => {
    try {
        if (!req.body.userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const orders = await orderModel.find({ userId: req.body.userId }).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Fetch user orders error:", error);
        res.status(500).json({ success: false, message: "Error fetching orders" });
    }
}

// Listing orders for admin panel
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("List orders error:", error);
        res.status(500).json({ success: false, message: "Error listing orders" });
    }
}

// api for updating order status
const updateStatus = async (req, res) => {
    try {
        if (!req.body.orderId || !req.body.status) {
            return res.status(400).json({ 
                success: false, 
                message: "Missing orderId or status" 
            });
        }

        const validStatuses = ["Food Processing", "Out for delivery", "Delivered"];
        if (!validStatuses.includes(req.body.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status value"
            });
        }

        const updatedOrder = await orderModel.findByIdAndUpdate(
            req.body.orderId,
            { status: req.body.status },
            { new: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.json({ success: true, message: "Status Updated Successfully" });
    } catch (error) {
        console.error("Update status error:", error);
        res.status(500).json({ success: false, message: "Error updating status" });
    }
}

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };