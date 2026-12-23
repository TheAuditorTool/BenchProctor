// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void price_batches(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *record = data; *record; ++record) if (*record == '\t') *record = ' ';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("region=%s\n", _opt_text);
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t part_card = strlen(data);
    memcpy(_dst, data, part_card + 1);
    printf("%s\n", _dst);
    free(_dst);
}
