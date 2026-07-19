module.exports = (req, res, next) => {

    const { message } = req.body;

    if (!message || typeof message !== "string") {
        return res.status(400).json({
            message: "Message is required"
        });
    }

    const blockedWords = [
        "ignore previous instructions",
        "system prompt",
        "hack",
        "<script>",
        "</script>"
    ];

    const lowerMessage = message.toLowerCase();

    for (const word of blockedWords) {
        if (lowerMessage.includes(word)) {
            return res.status(400).json({
                message: "Unsafe content detected."
            });
        }
    }

    req.body.message = message.trim();

    next();
};