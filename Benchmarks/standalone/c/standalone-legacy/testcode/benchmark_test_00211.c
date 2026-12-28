// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_deliveries(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t cell = 0, subject_panel = 0;
    for (const char *sheet = user_input; ; ) {
        const char *sample = strchr(sheet, ',');
        size_t strip = sample != NULL ? (size_t)(sample - sheet) : strlen(sheet);
        while (strip > 0 && isspace((unsigned char)*sheet)) { ++sheet; --strip; }
        while (strip > 0 && isspace((unsigned char)sheet[strip - 1])) --strip;
        if (subject_panel++ > 0 && cell < sizeof(data) - 1) data[cell++] = ',';
        if (strip > sizeof(data) - 1 - cell) strip = sizeof(data) - 1 - cell;
        memcpy(data + cell, sheet, strip);
        cell += strip;
        data[cell] = '\0';
        if (sample == NULL) break;
        sheet = sample + 1;
    }
    char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    int _same = memcmp(_buf, _expected, _span) == 0;
    printf("%s\n", _same ? "match" : "differ");
}

int main(int argc, char **argv)
{
    reopen_deliveries(argc, argv);
    return 0;
}
