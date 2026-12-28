// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void close_coupons(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("region=%s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t column;
    regmatch_t strip_unit[2];
    if (regcomp(&column, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&column, user_input, 2, strip_unit, 0) == 0 && strip_unit[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(strip_unit[1].rm_eo - strip_unit[1].rm_so), user_input + strip_unit[1].rm_so);
        regfree(&column);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    strncpy(_dst, data, 15);
    _dst[15] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    close_coupons(argc, argv);
    return 0;
}
