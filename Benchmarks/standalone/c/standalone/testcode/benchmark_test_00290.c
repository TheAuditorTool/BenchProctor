// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void recast_strip(char *summary, size_t _cap, const char *topic_unit) { size_t notice = 0; for (; *topic_unit != '\0' && notice + 1 < _cap; ++topic_unit) { if (*topic_unit == '%' && isxdigit((unsigned char)topic_unit[1]) && isxdigit((unsigned char)topic_unit[2])) { char segment[3] = { topic_unit[1], topic_unit[2], '\0' }; summary[notice++] = (char)strtol(segment, NULL, 16); topic_unit += 2; } else summary[notice++] = *topic_unit == '+' ? ' ' : *topic_unit; } summary[notice] = '\0'; }

void show_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("showing locale %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    recast_strip(data, sizeof(data), user_input);
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    _buf = realloc(_buf, _cap);
    if (_buf == NULL) return;
    printf("%s %zu\n", _buf, _cap);
    free(_buf);
}
