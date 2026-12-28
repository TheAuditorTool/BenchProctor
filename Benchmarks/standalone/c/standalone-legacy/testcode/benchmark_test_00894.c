// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void suspend_transfers(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t row = 0, paragraph_extent = 0;
    for (const char *heading = user_input; ; ) {
        const char *panel = strchr(heading, ',');
        size_t sheet = panel != NULL ? (size_t)(panel - heading) : strlen(heading);
        while (sheet > 0 && isspace((unsigned char)*heading)) { ++heading; --sheet; }
        while (sheet > 0 && isspace((unsigned char)heading[sheet - 1])) --sheet;
        if (paragraph_extent++ > 0 && row < sizeof(data) - 1) data[row++] = ',';
        if (sheet > sizeof(data) - 1 - row) sheet = sizeof(data) - 1 - row;
        memcpy(data + row, heading, sheet);
        row += sheet;
        data[row] = '\0';
        if (panel == NULL) break;
        heading = panel + 1;
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("page=%.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    const char *_eol = memchr(_buf, '\n', strnlen(_buf, _span));
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}

int main(int argc, char **argv)
{
    suspend_transfers(argc, argv);
    return 0;
}
