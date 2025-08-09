export function isWebSerialSupported() {
  return typeof navigator !== "undefined" && "serial" in navigator;
}
export function isWebUsbSupported() {
  return typeof navigator !== "undefined" && "usb" in navigator;
}
