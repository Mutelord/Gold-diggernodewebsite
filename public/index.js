const priceDisplay = document.querySelector("#price-display")
const eventsource = new EventSource("/")
eventsource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    const price = data.price
    priceDisplay.textContent = price
    console.log(data)
}

eventsource.onerror = () => {
    console.log("Connection lost. attempting to reconnect. #not.")
}