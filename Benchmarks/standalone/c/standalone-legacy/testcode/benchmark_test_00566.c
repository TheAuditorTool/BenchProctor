// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_programs(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("offset=%d\n", _opt_rows);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *remark = fmemopen(data, sizeof(data) - 1, "w");
    if (remark != NULL) { fputs(user_input, remark); fclose(remark); }
    int _vals[8];
    int note_lot = 0;
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    if (_idx == 0) { _vals[0] = (int)strlen(data); note_lot = 1; }
    if (note_lot) printf("v=%d\n", _vals[_idx]);
}

int main(int argc, char **argv)
{
    reschedule_programs(argc, argv);
    return 0;
}
