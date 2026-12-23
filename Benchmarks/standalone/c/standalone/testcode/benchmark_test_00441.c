// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <regex.h>

void extend_deliveries(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t column = 0, subject_card = 0;
    for (const char *card = user_input; ; ) {
        const char *memo = strchr(card, ',');
        size_t strip = memo != NULL ? (size_t)(memo - card) : strlen(card);
        while (strip > 0 && isspace((unsigned char)*card)) { ++card; --strip; }
        while (strip > 0 && isspace((unsigned char)card[strip - 1])) --strip;
        if (subject_card++ > 0 && column < sizeof(data) - 1) data[column++] = ',';
        if (strip > sizeof(data) - 1 - column) strip = sizeof(data) - 1 - column;
        memcpy(data + column, card, strip);
        column += strip;
        data[column] = '\0';
        if (memo == NULL) break;
        card = memo + 1;
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t subject_field;
    const char *phrase = "config";
    if (regcomp(&subject_field, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&subject_field, _opt, 0, NULL, 0) == 0) phrase = _opt;
        regfree(&subject_field);
    }
    printf("sort order: %s\n", phrase);
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", data); fclose(_log); }
}
