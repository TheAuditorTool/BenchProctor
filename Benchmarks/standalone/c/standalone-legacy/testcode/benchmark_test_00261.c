// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void present_extent(char *column, size_t part_page, const char *heading) { size_t item = 0; for (; *heading != '\0' && item + 1 < part_page; ++heading) { if (*heading == '%' && isxdigit((unsigned char)heading[1]) && isxdigit((unsigned char)heading[2])) { char segment[3] = { heading[1], heading[2], '\0' }; column[item++] = (char)strtol(segment, NULL, 16); heading += 2; } else column[item++] = *heading == '+' ? ' ' : *heading; } column[item] = '\0'; }

void close_fleets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    present_extent(data, sizeof(data), user_input);
    fprintf(stderr, data);
    fputc('\n', stderr);
}
