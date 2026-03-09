export function parseMinAmount(value: string): number | null {
    const trimmedValue = value.trim();
    if (trimmedValue === "") {
        return null;
    }

    const parsedValue = Number(trimmedValue);
    if (!Number.isFinite(parsedValue)) {
        return null;
    }

    return parsedValue;
}
