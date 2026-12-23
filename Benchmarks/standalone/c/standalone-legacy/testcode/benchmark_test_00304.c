// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void assign_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _bn_copy[512];
    size_t clause = 0;
    for (const char *outline_record = data; *outline_record != '\0' && clause + 1 < sizeof(_bn_copy);) {
        if (strncmp(outline_record, "../", 3) == 0) outline_record += 3;
        else _bn_copy[clause++] = *outline_record++;
    }
    _bn_copy[clause] = '\0';
    const char *excerpt = _bn_copy;
    char listing[512];
    snprintf(listing, sizeof(listing), "/var/app/data/%s", excerpt);
    remove(listing);
}
