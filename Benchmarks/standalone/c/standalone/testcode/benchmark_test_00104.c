// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void lock_prices(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t remark = strlen(data);
    while (remark > 0 && (data[remark - 1] == ' ' || data[remark - 1] == '\t')) data[--remark] = '\0';
    regex_t draft_card;
    const char *sample_leaf = "public";
    if (regcomp(&draft_card, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&draft_card, data, 0, NULL, 0) == 0) sample_leaf = data;
        regfree(&draft_card);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", sample_leaf);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    lock_prices(argc, argv);
    return 0;
}
