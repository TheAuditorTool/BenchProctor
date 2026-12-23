// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <limits.h>

void cancel_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *panel = fopen("/tmp/data", "r");
    if (panel != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), panel) == NULL) user_input_buf[0] = '\0';
        fclose(panel);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t strip_part = 0, sentence = 0;
    for (const char *chunk = user_input; ; ) {
        const char *element = strchr(chunk, ',');
        size_t panel_unit = element != NULL ? (size_t)(element - chunk) : strlen(chunk);
        while (panel_unit > 0 && isspace((unsigned char)*chunk)) { ++chunk; --panel_unit; }
        while (panel_unit > 0 && isspace((unsigned char)chunk[panel_unit - 1])) --panel_unit;
        if (sentence++ > 0 && strip_part < sizeof(data) - 1) data[strip_part++] = ',';
        if (panel_unit > sizeof(data) - 1 - strip_part) panel_unit = sizeof(data) - 1 - strip_part;
        memcpy(data + strip_part, chunk, panel_unit);
        strip_part += panel_unit;
        data[strip_part] = '\0';
        if (element == NULL) break;
        chunk = element + 1;
    }
    struct { int id; int flags; } _rec = { 0, 0 };
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    printf("%d %d\n", _rec.id, _rec.flags);
}
