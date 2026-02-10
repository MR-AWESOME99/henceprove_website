// Reusable Framer Motion animation variants
export const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

export const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

export const hoverLift = {
    rest: { y: 0, scale: 1 },
    hover: {
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
    }
};

export const fillOnHover = {
    rest: {
        backgroundColor: "rgba(255, 255, 255, 1)",
        color: "#111111"
    },
    hover: {
        backgroundColor: "rgba(37, 99, 235, 1)",
        color: "#FFFFFF",
        transition: { duration: 0.25, ease: "easeInOut" }
    }
};

export const floatingAnimation = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

export const scaleOnHover = {
    rest: { scale: 1 },
    hover: {
        scale: 1.05,
        transition: { duration: 0.2, ease: "easeOut" }
    }
};

export const slideFromBottom = {
    hidden: { y: 60, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
};

export const cardHover = {
    rest: {
        boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        y: 0
    },
    hover: {
        boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        y: -6,
        transition: { duration: 0.25, ease: "easeOut" }
    }
};

// Parallax tilt effect
export const createParallaxTilt = (mouseX, mouseY, elementRef) => {
    if (!elementRef.current) return {};

    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (mouseX - centerX) / rect.width;
    const deltaY = (mouseY - centerY) / rect.height;

    return {
        rotateY: deltaX * 10,
        rotateX: -deltaY * 10,
        transition: { duration: 0.2, ease: "easeOut" }
    };
};
