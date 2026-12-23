// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void finalize_jobs(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("region=%s\n", _opt_text);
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
    regex_t cell;
    regmatch_t extent_record[2];
    if (regcomp(&cell, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&cell, user_input, 2, extent_record, 0) == 0 && extent_record[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(extent_record[1].rm_eo - extent_record[1].rm_so), user_input + extent_record[1].rm_so);
        regfree(&cell);
    }
    char _dst[16];
    size_t _n = strlen(data);
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
}
