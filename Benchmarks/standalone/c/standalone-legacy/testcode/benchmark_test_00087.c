// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reserve_trainings(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    FILE *section_row = fmemopen(data, sizeof(data) - 1, "w");
    if (section_row != NULL) { fputs(user_input, section_row); fclose(section_row); }
    regex_t extent_card;
    const char *outline_strip = "public";
    if (regcomp(&extent_card, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&extent_card, data, 0, NULL, 0) == 0) outline_strip = data;
        regfree(&extent_card);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", outline_strip);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    reserve_trainings(argc, argv);
    return 0;
}
