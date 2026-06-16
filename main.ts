input.onGesture(Gesture.EightG, function () {
    radio.sendString("Ow")
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("Hi")
})
input.onGesture(Gesture.FreeFall, function () {
    radio.sendString("SOS")
})
input.onGesture(Gesture.ScreenDown, function () {
    radio.sendString("831")
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("XOXo")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("Bye")
})
input.onGesture(Gesture.Shake, function () {
    radio.sendString(":)")
})
basic.forever(function () {
	
})
