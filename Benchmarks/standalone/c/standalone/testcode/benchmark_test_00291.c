// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reassign_drivers(int argc, char **argv)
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
    regex_t listing;
    regmatch_t column_lot[2];
    if (regcomp(&listing, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&listing, user_input, 2, column_lot, 0) == 0 && column_lot[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(column_lot[1].rm_eo - column_lot[1].rm_so), user_input + column_lot[1].rm_so);
        regfree(&listing);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _n = strlen(data);
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    reassign_drivers(argc, argv);
    return 0;
}
