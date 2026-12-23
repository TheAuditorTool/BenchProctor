// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void finalize_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t note = 0, part_piece = 0;
    for (const char *excerpt = user_input; ; ) {
        const char *heading = strchr(excerpt, ',');
        size_t snapshot = heading != NULL ? (size_t)(heading - excerpt) : strlen(excerpt);
        while (snapshot > 0 && isspace((unsigned char)*excerpt)) { ++excerpt; --snapshot; }
        while (snapshot > 0 && isspace((unsigned char)excerpt[snapshot - 1])) --snapshot;
        if (part_piece++ > 0 && note < sizeof(data) - 1) data[note++] = ',';
        if (snapshot > sizeof(data) - 1 - note) snapshot = sizeof(data) - 1 - note;
        memcpy(data + note, excerpt, snapshot);
        note += snapshot;
        data[note] = '\0';
        if (heading == NULL) break;
        excerpt = heading + 1;
    }
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n <= sizeof(_opt_codes)) fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    memcpy(_out, _buf, _span);
    printf("%.*s\n", (int)_span, _out);
}
