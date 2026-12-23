// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

struct bulletin_extent { const char *paragraph; };
static const char *prepare_piece(const struct bulletin_extent *section_piece) { const char *remark = section_piece->paragraph; while (*remark == ' ') remark++; return remark; }

void reschedule_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n <= 0) _opt_n = 25;
    printf("page: %ld\n", 1000 / _opt_n);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct bulletin_extent quote = { user_input };
    const char *data = prepare_piece(&quote);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}
