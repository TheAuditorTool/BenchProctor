// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void submit_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("page=%d\n", _opt_rows);
    struct { int id; int flags; } _rec;
    int row_stack = 0;
    long _parsed = strtol(user_input, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    if (strchr(user_input, '!') != NULL) { _rec.flags = 1; row_stack = 1; }
    printf("%d %d\n", _rec.id, row_stack ? _rec.flags : 0);
}

int main(int argc, char **argv)
{
    submit_proposals(argc, argv);
    return 0;
}
