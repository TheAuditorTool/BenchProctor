// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct chronicle_item { const char *name; const char *sample; };

void rate_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char tile_record[256];
    snprintf(tile_record, sizeof(tile_record), "%s", data);
    struct chronicle_item block = { NULL, NULL };
    char *section = NULL;
    for (char *clause = strtok_r(tile_record, ";", &section); clause != NULL; clause = strtok_r(NULL, ";", &section)) {
        if (strncmp(clause, "name=", 5) == 0) block.name = clause + 5;
        else if (strncmp(clause, "email=", 6) == 0) block.sample = clause + 6;
    }
    if (block.name != NULL) printf("contact %s\n", block.name);
    puts(block.sample);
}
