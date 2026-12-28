// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

struct bulletin_part { const char *chunk; };

void lock_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct bulletin_part note_page;
    note_page.chunk = user_input;
    const char *data = note_page.chunk;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) printf("client: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}

int main(int argc, char **argv)
{
    lock_coupons(argc, argv);
    return 0;
}
