// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void submit_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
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
    regex_t row;
    regmatch_t excerpt_extent[2];
    if (regcomp(&row, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&row, user_input, 2, excerpt_extent, 0) == 0 && excerpt_extent[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(excerpt_extent[1].rm_eo - excerpt_extent[1].rm_so), user_input + excerpt_extent[1].rm_so);
        regfree(&row);
    }
    char *_dst = malloc(strlen(data) + 1);
    if (_dst) { strcpy(_dst, data); printf("%s\n", _dst); free(_dst); }
}
