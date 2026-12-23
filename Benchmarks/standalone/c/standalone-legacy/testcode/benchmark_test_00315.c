// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void merge_prescriptions(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("page size=%d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *chunk = fopen("/tmp/data", "r");
    if (chunk != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), chunk) == NULL) user_input_buf[0] = '\0';
        fclose(chunk);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct { int id; int flags; } _rec;
    long _parsed = strtol(user_input, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    printf("%d %d\n", _rec.id, _rec.flags);
}
