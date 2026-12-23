// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void summarize_kits(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing view %s\n", _opt_text);
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t outline = 0, draft_sheet = 0;
    for (const char *item = user_input; ; ) {
        const char *element = strchr(item, ',');
        size_t note = element != NULL ? (size_t)(element - item) : strlen(item);
        while (note > 0 && isspace((unsigned char)*item)) { ++item; --note; }
        while (note > 0 && isspace((unsigned char)item[note - 1])) --note;
        if (draft_sheet++ > 0 && outline < sizeof(data) - 1) data[outline++] = ',';
        if (note > sizeof(data) - 1 - outline) note = sizeof(data) - 1 - outline;
        memcpy(data + outline, item, note);
        outline += note;
        data[outline] = '\0';
        if (element == NULL) break;
        item = element + 1;
    }
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    if (strlen(data) < 32 - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
    free(_dst);
}
