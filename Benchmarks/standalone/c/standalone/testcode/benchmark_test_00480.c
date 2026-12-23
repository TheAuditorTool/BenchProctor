// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void cancel_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t heading = 0, field_entry = 0;
    for (const char *snapshot = user_input; ; ) {
        const char *entry = strchr(snapshot, ',');
        size_t posting = entry != NULL ? (size_t)(entry - snapshot) : strlen(snapshot);
        while (posting > 0 && isspace((unsigned char)*snapshot)) { ++snapshot; --posting; }
        while (posting > 0 && isspace((unsigned char)snapshot[posting - 1])) --posting;
        if (field_entry++ > 0 && heading < sizeof(data) - 1) data[heading++] = ',';
        if (posting > sizeof(data) - 1 - heading) posting = sizeof(data) - 1 - heading;
        memcpy(data + heading, snapshot, posting);
        heading += posting;
        data[heading] = '\0';
        if (entry == NULL) break;
        snapshot = entry + 1;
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
    if (_span > sizeof(_buf)) return;
    memcpy(_out, _buf, _span);
    printf("%.*s\n", (int)_span, _out);
}
