// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char _bn_copy[512];
    size_t sheet = 0;
    for (const char *field_line = user_input; *field_line != '\0' && sheet + 1 < sizeof(_bn_copy);) {
        if (strncmp(field_line, "../", 3) == 0) field_line += 3;
        else _bn_copy[sheet++] = *field_line++;
    }
    _bn_copy[sheet] = '\0';
    const char *page = _bn_copy;
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", page);
    FILE *_f = fopen(snapshot, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    prioritize_reviews(argc, argv);
    return 0;
}
