// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct logbook_column { const char *name; const char *clause; };

void pin_devices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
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
    char caption_field[256];
    snprintf(caption_field, sizeof(caption_field), "%s", data);
    struct logbook_column block = { NULL, NULL };
    char *sample = NULL;
    for (char *part = strtok_r(caption_field, ";", &sample); part != NULL; part = strtok_r(NULL, ";", &sample)) {
        if (strncmp(part, "name=", 5) == 0) block.name = part + 5;
        else if (strncmp(part, "email=", 6) == 0) block.clause = part + 6;
    }
    if (block.name != NULL) printf("contact %s\n", block.name);
    puts(block.clause != NULL ? block.clause : "(no email)");
}
