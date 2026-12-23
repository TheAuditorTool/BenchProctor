// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void hold_courses(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *column = fmemopen(data, sizeof(data) - 1, "w");
    if (column != NULL) { fputs(user_input, column); fclose(column); }
    const char *_opt = (argc > 1) ? argv[1] : "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("page: %d\n", _opt_rows);
    size_t _n = strlen(data);
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    printf("%d\n", _mode);
}
