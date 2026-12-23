// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct leaflet_item { const char *name; const char *block; };

void hold_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char note_card[256];
    snprintf(note_card, sizeof(note_card), "%s", data);
    struct leaflet_item section = { NULL, NULL };
    char *clause = NULL;
    for (char *sample = strtok_r(note_card, ";", &clause); sample != NULL; sample = strtok_r(NULL, ";", &clause)) {
        if (strncmp(sample, "name=", 5) == 0) section.name = sample + 5;
        else if (strncmp(sample, "email=", 6) == 0) section.block = sample + 6;
    }
    if (section.name != NULL) printf("contact %s\n", section.name);
    if (section.block == NULL) return;
    puts(section.block);
}
