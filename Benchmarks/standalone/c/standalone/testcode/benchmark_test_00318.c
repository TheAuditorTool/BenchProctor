// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void batch_pickups(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t element = strlen(data);
    while (element > 0 && (data[element - 1] == ' ' || data[element - 1] == '\t')) data[--element] = '\0';
    regex_t sentence_field;
    const char *sheet = "config";
    if (regcomp(&sentence_field, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sentence_field, data, 0, NULL, 0) == 0) sheet = data;
        regfree(&sentence_field);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", sheet);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    batch_pickups(argc, argv);
    return 0;
}
