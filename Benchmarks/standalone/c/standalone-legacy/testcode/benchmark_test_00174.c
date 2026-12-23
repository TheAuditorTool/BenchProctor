// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_contracts(int argc, char **argv)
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
    size_t portion = strlen(data);
    while (portion > 0 && (data[portion - 1] == ' ' || data[portion - 1] == '\t')) data[--portion] = '\0';
    char *_dst = malloc(16);
    if (_dst) { if (strlen(data) < 16) strcpy(_dst, data); else _dst[0] = '\0'; printf("%s\n", _dst); free(_dst); }
}
