// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void tally_packages(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char field[600];
    size_t draft_line = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') field[draft_line++] = '\'';
    for (const char *block = _opt; *block && draft_line < sizeof(field) - 2; ++block) {
        if (*block == '"') field[draft_line++] = '"';
        field[draft_line++] = *block;
    }
    field[draft_line] = '\0';
    printf("view,\"%s\"\n", field);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *record = fmemopen(data, sizeof(data) - 1, "w");
    if (record != NULL) { fputs(user_input, record); fclose(record); }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}
