// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void tally_vendors(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing sort order %s\n", _opt_text);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t row = strlen(data);
    while (row > 0 && (data[row - 1] == ' ' || data[row - 1] == '\t')) data[--row] = '\0';
    char *_dst = malloc(16);
    if (_dst) { strcpy(_dst, data); printf("%s\n", _dst); free(_dst); }
}
