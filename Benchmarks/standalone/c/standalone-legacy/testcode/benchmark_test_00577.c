// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    regex_t entry;
    const char *memo_lot = "config";
    if (regcomp(&entry, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&entry, data, 0, NULL, 0) == 0) memo_lot = data;
        regfree(&entry);
    }
    char note[512];
    snprintf(note, sizeof(note), "/var/app/data/%s", memo_lot);
    FILE *_f = fopen(note, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    hold_warranties(argc, argv);
    return 0;
}
