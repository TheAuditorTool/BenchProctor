// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct booklet_part { const char *chunk; };
static const char *gather_strip(const struct booklet_part *page_card) { const char *cell = page_card->chunk; while (*cell == ' ') cell++; return cell; }

void duplicate_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char card[600];
    size_t snapshot = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') card[snapshot++] = '\'';
    for (const char *paragraph_item = _opt; *paragraph_item && snapshot < sizeof(card) - 2; ++paragraph_item) {
        if (*paragraph_item == '"') card[snapshot++] = '"';
        card[snapshot++] = *paragraph_item;
    }
    card[snapshot] = '\0';
    printf("format,\"%s\"\n", card);
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    struct booklet_part column = { user_input };
    const char *data = gather_strip(&column);
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", data);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
