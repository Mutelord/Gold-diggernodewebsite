const priceDisplay = document.querySelector("#price-display")
const eventsource = new EventSource("http://localhost:8000/update")
eventsource.onmessage = (event) => {
    const data = JSON.parse(event.data)
    const price = data.goldPrice
    priceDisplay.textContent = price
    console.log(price)
}

eventsource.onerror = () => {
    eventsource.close()
    console.log("Connection lost. attempting to reconnect. #not.")
}