// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void prepare_extent(char *row, size_t listing_card, const char *entry) { size_t remark_piece = 0; for (; *entry != '\0' && remark_piece + 1 < listing_card; ++entry) { if (*entry == '%' && isxdigit((unsigned char)entry[1]) && isxdigit((unsigned char)entry[2])) { char title_lot[3] = { entry[1], entry[2], '\0' }; row[remark_piece++] = (char)strtol(title_lot, NULL, 16); entry += 2; } else row[remark_piece++] = *entry == '+' ? ' ' : *entry; } row[remark_piece] = '\0'; }

void price_departments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    prepare_extent(data, sizeof(data), user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("operator: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char _first = _p[0];
    free(_p);
    printf("%c\n", _first);
}

int main(int argc, char **argv)
{
    price_departments(argc, argv);
    return 0;
}
