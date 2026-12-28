// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void tally_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("length: %d\n", _opt_rows);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t slot = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, slot);
    data[slot] = '\0';
    struct { int id; int flags; } _rec;
    memset(&_rec, 0, sizeof(_rec));
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    printf("%d %d\n", _rec.id, _rec.flags);
}

int main(int argc, char **argv)
{
    tally_venues(argc, argv);
    return 0;
}
