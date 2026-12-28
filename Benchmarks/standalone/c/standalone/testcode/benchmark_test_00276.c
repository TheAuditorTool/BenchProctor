// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void track_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    regex_t snapshot;
    const char *posting_batch = "config";
    if (regcomp(&snapshot, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&snapshot, user_input, 0, NULL, 0) == 0) posting_batch = user_input;
        regfree(&snapshot);
    }
    char passage_sheet[512];
    snprintf(passage_sheet, sizeof(passage_sheet), "/var/app/data/%s", posting_batch);
    FILE *_f = fopen(passage_sheet, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    track_periods(argc, argv);
    return 0;
}
