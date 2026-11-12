function buildCharacterIndex(data, forms, independent) {
    const original = new Map(data.map(row => [row[0], row]));
    const aliases = new Map();
    for (const [char, [, , , related]] of Object.entries(forms)) {
        if (!original.has(char)) continue;
        for (const alias of related) {
            if (!aliases.has(alias)) aliases.set(alias, []);
            aliases.get(alias).push(char);
        }
    }

    const independentChars = new Set(independent);
    const lookup = new Map();
    function findHeadwords(char) {
        const headwords = new Set();
        const visited = new Set();
        function visit(form) {
            if (visited.has(form)) return;
            visited.add(form);
            const targets = aliases.get(form);
            if ((!targets || independentChars.has(form)) && original.has(form)) headwords.add(form);
            for (const target of targets || []) visit(target);
        }
        visit(char);
        if (!headwords.size && original.has(char)) headwords.add(char);
        return [...headwords];
    }

    for (const char of new Set([...original.keys(), ...aliases.keys()])) {
        lookup.set(char, findHeadwords(char));
    }

    const sources = new Map();
    for (const [char, row] of original) {
        const [headword, ...others] = lookup.get(char);
        // A form shared by different headwords can carry readings from different senses.
        if (!others.length && headword !== char) {
            if (!sources.has(headword)) sources.set(headword, []);
            sources.get(headword).push(row);
        }
    }

    const rows = new Map();
    for (const [char, row] of original) {
        if (!lookup.get(char).includes(char)) continue;
        const grouped = [row, ...(sources.get(char) || [])];
        rows.set(char, row.map((value, col) => {
            if (col < 2 || grouped.length === 1) return value;
            const separator = col === 10 ? /\s*\|\s*/ : /,\s*/;
            const readings = grouped.flatMap(source => source[col].split(separator)).filter(Boolean);
            return [...new Set(readings)].join(col === 10 ? ' | ' : ', ');
        }));
    }

    function otherVariants(row) {
        const [char] = row;
        const related = forms[char]?.[3] || '';
        return row[11].split(',').map(value => value.trim()).filter(value =>
            value && value !== char && !related.includes(value) && !lookup.get(value)?.includes(char));
    }

    return { rows, lookup, otherVariants };
}
