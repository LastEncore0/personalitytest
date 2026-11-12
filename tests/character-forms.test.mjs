import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createContext, runInContext } from 'node:vm';

const context = createContext({ window: {} });
for (const file of ['dict_data.js', 'character_forms.js', 'character_index.js']) {
    runInContext(readFileSync(new URL(`../characterreadings/${file}`, import.meta.url), 'utf8'), context);
}
const { CHARACTER_READINGS_DATA, CHARACTER_FORMS, CHARACTER_FORMS_INDEPENDENT } = context.window;
const { lookup, rows, otherVariants } = context.buildCharacterIndex(
    CHARACTER_READINGS_DATA, CHARACTER_FORMS, CHARACTER_FORMS_INDEPENDENT
);

test('a simplified form can look up two separate traditional headwords', () => {
    assert.deepEqual([...lookup.get('发')], ['發', '髮']);
    assert.deepEqual([...lookup.get('發')], ['發']);
    assert.deepEqual([...lookup.get('髮')], ['髮']);
    assert.equal(rows.has('发'), false);
    assert.equal(rows.get('發')[3], 'fā');
    assert.equal(rows.get('髮')[3], 'fà');
    assert.equal(otherVariants(rows.get('發')).includes('发'), false);
});

test('orthographic aliases lead to the same card even when the glyph is hidden', () => {
    for (const [form, headword] of [['读', '讀'], ['読', '讀'], ['册', '冊'], ['国', '國']]) {
        assert.deepEqual([...lookup.get(form)], [headword]);
        assert.equal(rows.has(form), false);
    }
    assert.deepEqual([...CHARACTER_FORMS['讀']], ['读', '読', '', '読读']);
    assert.deepEqual([...CHARACTER_FORMS['冊']], ['', '', '', '册']);
    assert.deepEqual([...CHARACTER_FORMS['國']], ['', '', '国', '国']);
    assert.ok(rows.get('讀')[3].includes('dòu'));
    assert.ok(otherVariants(rows.get('國')).includes('圀'));
});

test('regional glyphs may differ at the same Unicode code point', () => {
    assert.deepEqual([...CHARACTER_FORMS['骨']], ['骨', '骨', '', '']);
    assert.deepEqual([...CHARACTER_FORMS['直']], ['', '直', '', '']);
    assert.equal(CHARACTER_FORMS['一'], undefined);
});
