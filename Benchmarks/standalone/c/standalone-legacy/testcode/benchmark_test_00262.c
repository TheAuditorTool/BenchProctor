// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void publish_suppliers(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t sheet = 0, note_tile = 0;
    for (const char *row = user_input; ; ) {
        const char *panel = strchr(row, ',');
        size_t heading = panel != NULL ? (size_t)(panel - row) : strlen(row);
        while (heading > 0 && isspace((unsigned char)*row)) { ++row; --heading; }
        while (heading > 0 && isspace((unsigned char)row[heading - 1])) --heading;
        if (note_tile++ > 0 && sheet < sizeof(data) - 1) data[sheet++] = ',';
        if (heading > sizeof(data) - 1 - sheet) heading = sizeof(data) - 1 - sheet;
        memcpy(data + sheet, row, heading);
        sheet += heading;
        data[sheet] = '\0';
        if (panel == NULL) break;
        row = panel + 1;
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("page=%.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    const char *_eol = memchr(_buf, '\n', _span);
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}

int main(int argc, char **argv)
{
    publish_suppliers(argc, argv);
    return 0;
}
