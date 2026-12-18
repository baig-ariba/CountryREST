export class Country {
    flag;
    name;
    alpha3;
    code;
    nativeName;
    population;
    region;
    sub_region;
    capitals;
    top_level_domain;
    currencies;
    languages;
    border_countries;
    constructor(flag, name, alpha3, code, nativeName, population, region, sub_region, capitals, top_level_domain, currencies, languages, border_countries) {
        this.flag = flag,
            this.name = name,
            this.alpha3 = alpha3;
        this.code = code,
            this.nativeName = nativeName;
        this.population = population,
            this.region = region;
        this.sub_region = sub_region;
        this.capitals = capitals;
        this.top_level_domain = top_level_domain,
            this.currencies = currencies,
            this.languages = languages,
            this.border_countries = border_countries;
    }
    displayCountry(country) {
        if (!country) {
            throw new Error("Country doesnot exist");
        }
        else {
            console.log(`${country.flag}, ${country.name},  ${country.code},  ${country.population}, , ${country.region}, ${country.capitals}`);
        }
    }
}
//# sourceMappingURL=country.js.map