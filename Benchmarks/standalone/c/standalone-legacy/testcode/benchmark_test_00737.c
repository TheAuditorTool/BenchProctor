// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void resume_timesheets(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t sample = 0, strip_part = 0;
    for (const char *sheet = user_input; ; ) {
        const char *strip = strchr(sheet, ',');
        size_t row = strip != NULL ? (size_t)(strip - sheet) : strlen(sheet);
        while (row > 0 && isspace((unsigned char)*sheet)) { ++sheet; --row; }
        while (row > 0 && isspace((unsigned char)sheet[row - 1])) --row;
        if (strip_part++ > 0 && sample < sizeof(data) - 1) data[sample++] = ',';
        if (row > sizeof(data) - 1 - sample) row = sizeof(data) - 1 - sample;
        memcpy(data + sample, sheet, row);
        sample += row;
        data[sample] = '\0';
        if (strip == NULL) break;
        sheet = strip + 1;
    }
    char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) return;
    int _same = memcmp(_buf, _expected, _span) == 0;
    printf("%s\n", _same ? "match" : "differ");
}

int main(int argc, char **argv)
{
    resume_timesheets(argc, argv);
    return 0;
}
