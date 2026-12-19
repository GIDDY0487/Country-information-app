const searchCountryInfoEl = document.querySelector("#searchCountryInfo")
const searchBtnEl = document.querySelector("#searchBtn")
const CurrenciesEl = document.querySelector("#Currencies")
const LanguagesEl = document.querySelector("#Languages")
const timeZonesEl = document.querySelector("#timeZones")
const callinCodeEl = document.querySelector("#callinCode")
const DemonymEl = document.querySelector("#Demonym")
const topLevelDomainEl = document.querySelector("#topLevelDomain")
const isoCodesEl = document.querySelector("#isoCodes")
const coordinatesEl = document.querySelector("#co-ordinates")
const CapitalEl = document.querySelector("#Capital")
const countryDataEl = document.querySelector("#countryData")
const countryEl = document.querySelector("#country")
const countryNameEl = document.querySelector("#countryName")
const flagEl = document.querySelector("#flag")
const alphaOneEl = document.querySelector("#alphaOne")
const capitalEl = document.querySelector("#capital")
const populationEl = document.querySelector("#population")
const areaEl = document.querySelector("#area")
const densityEl = document.querySelector("#density")
const countryInfoContainerEl = document.querySelector("#countryInfoContainer")
const giddyEl = document.querySelector("#giddy")
let countryEntered;

searchBtnEl.addEventListener("click", async function countryInfoApp() {
    try {
    countryEntered = searchCountryInfoEl.value
    countryInfoContainerEl.style.display = "grid"
    giddyEl.style.display = "grid"
    const res = await fetch(`https://countries.dev/name/${countryEntered}`)
    const data = await res.json()
    const currencyData = data[0].currencies[0].code
    const launguageData = data[0].languages[0].name
    const timeZoneData = data[0].timezones[0]
    const callingCodeData = data[0].callingCodes[0]
    const demonymData = data[0].demonym
    const topLevelDomainData = data[0].topLevelDomain[0]
    const isoCodesData = data[0].alpha3Code
    const capitalData = data[0].capital
    const coordinatesData = data[0].latlng.join(", ")
    const flagImg = data[0].flags.svg
    const alphaOneData = data[0].alpha2Code
    const capitalCity = data[0].capital
    const populationData = data[0].population
    const areaData = data[0].area
    const densityData = Math.round(data[0].populationDensity) 
    // console.log(extractData);
    searchCountryInfoEl.value = ""
    countryEl.textContent = `key fact about ${countryEntered}`
    CurrenciesEl.textContent = `${currencyData}`
    LanguagesEl.textContent = `${launguageData}`
    timeZonesEl.textContent = `${timeZoneData}`
    callinCodeEl.textContent = `+${callingCodeData}`
    DemonymEl.textContent = `${demonymData}`
    topLevelDomainEl.textContent = `${topLevelDomainData}`
    isoCodesEl.textContent = `${isoCodesData}`
    CapitalEl.textContent = `${capitalData}`
    coordinatesEl.textContent = `${coordinatesData}`
    countryNameEl.textContent = `${countryEntered}`
    alphaOneEl.textContent = `${alphaOneData}`
    capitalEl.textContent = `${capitalCity}`
    populationEl.textContent = `${populationData}`
    areaEl.textContent = `${areaData} km²`
    densityEl.textContent = `${densityData} km²`
    flagEl.src = `${flagImg}`
    } catch (error) {
        alert("Country not found")
    }
})