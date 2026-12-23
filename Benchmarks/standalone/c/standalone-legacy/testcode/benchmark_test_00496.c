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

void reschedule_returns(int argc, char **argv)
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
    size_t row_batch = 0, portion = 0;
    for (const char *element = user_input; ; ) {
        const char *outline = strchr(element, ',');
        size_t title_tile = outline != NULL ? (size_t)(outline - element) : strlen(element);
        while (title_tile > 0 && isspace((unsigned char)*element)) { ++element; --title_tile; }
        while (title_tile > 0 && isspace((unsigned char)element[title_tile - 1])) --title_tile;
        if (portion++ > 0 && row_batch < sizeof(data) - 1) data[row_batch++] = ',';
        if (title_tile > sizeof(data) - 1 - row_batch) title_tile = sizeof(data) - 1 - row_batch;
        memcpy(data + row_batch, element, title_tile);
        row_batch += title_tile;
        data[row_batch] = '\0';
        if (outline == NULL) break;
        element = outline + 1;
    }
    struct { int id; int flags; } _rec;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    printf("%d %d\n", _rec.id, _rec.flags);
}
