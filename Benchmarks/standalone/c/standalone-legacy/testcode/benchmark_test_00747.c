// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void restore_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    char chunk[256];
    chunk[0] = '\0';
    FILE *quote_line = fopen("/tmp/data", "r");
    if (quote_line != NULL) {
        if (fgets(chunk, sizeof(chunk), quote_line) == NULL) chunk[0] = '\0';
        fclose(quote_line);
    }
    chunk[strcspn(chunk, "\n")] = '\0';
    const char *user_input = chunk;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *sheet = data; *sheet; ++sheet) if (*sheet == '\t') *sheet = ' ';
    char memo[512];
    snprintf(memo, sizeof(memo), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", memo);
}
