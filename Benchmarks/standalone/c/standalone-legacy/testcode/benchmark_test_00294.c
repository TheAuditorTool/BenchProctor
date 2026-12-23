// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void tally_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    char snapshot[256];
    snapshot[0] = '\0';
    FILE *detail_page = fopen("/tmp/data", "r");
    if (detail_page != NULL) {
        if (fgets(snapshot, sizeof(snapshot), detail_page) == NULL) snapshot[0] = '\0';
        fclose(detail_page);
    }
    snapshot[strcspn(snapshot, "\n")] = '\0';
    const char *user_input = snapshot;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *excerpt = data; *excerpt; ++excerpt) if (*excerpt == '\t') *excerpt = ' ';
    regex_t sheet;
    const char *clause = "config";
    if (regcomp(&sheet, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sheet, data, 0, NULL, 0) == 0) clause = data;
        regfree(&sheet);
    }
    char extent_strip[512];
    snprintf(extent_strip, sizeof(extent_strip), "/var/app/data/%s", clause);
    rename("/var/app/staging/upload.part", extent_strip);
}
