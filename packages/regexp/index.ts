export function parseCode(entry: string): string {
    if (typeof entry !== "string") return "Debe ser un string";

    const match = /^[a-zA-Z](?<start>\d{4})[a-zA-Z](?<year>\d{4})_(?<end>[A-Z0-9]{3})$/.exec(entry)

    if (!match || !match.groups) {
        return "String de entrada no válido";
    }

    const { start, year, end } = match.groups

    return `VALORES EXTRAIDOS ---> ${start} , ${year} , ${end}`;
}

console.log(parseCode("A0129T2019_9A0"));