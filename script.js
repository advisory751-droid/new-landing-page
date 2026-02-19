function selectService(occasion, type, price) {
    const phoneNumber = "917888530462"; // Country code + your number
    
    const message = `Hi! I found your website and want to book a session:%0A%0A` +
                    `✨ Event: ${occasion}%0A` +
                    `💄 Style: ${type}%0A` +
                    `💰 Starting Price: $${price}%0A%0A` +
                    `Can you tell me more about your availability?`;

    // Opens WhatsApp with the message ready
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}
