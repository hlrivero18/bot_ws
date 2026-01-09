function sanitizeName(name) {
    return name.replace(/[<>:"/\\|?*]/g, "_");
}

export default sanitizeName;