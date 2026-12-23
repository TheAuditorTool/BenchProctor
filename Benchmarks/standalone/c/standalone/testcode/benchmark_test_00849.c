// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reassign_itineraries(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing view %s\n", _opt_text);
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t item = 0, slot_stack = 0;
    for (const char *heading = user_input; ; ) {
        const char *element = strchr(heading, ',');
        size_t outline = element != NULL ? (size_t)(element - heading) : strlen(heading);
        while (outline > 0 && isspace((unsigned char)*heading)) { ++heading; --outline; }
        while (outline > 0 && isspace((unsigned char)heading[outline - 1])) --outline;
        if (slot_stack++ > 0 && item < sizeof(data) - 1) data[item++] = ',';
        if (outline > sizeof(data) - 1 - item) outline = sizeof(data) - 1 - item;
        memcpy(data + item, heading, outline);
        item += outline;
        data[item] = '\0';
        if (element == NULL) break;
        heading = element + 1;
    }
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}
