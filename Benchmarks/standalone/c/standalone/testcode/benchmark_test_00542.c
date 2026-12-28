// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void merge_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t panel;
    regmatch_t title_line[2];
    if (regcomp(&panel, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&panel, user_input, 2, title_line, 0) == 0 && title_line[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(title_line[1].rm_eo - title_line[1].rm_so), user_input + title_line[1].rm_so);
        regfree(&panel);
    }
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", data);
    FILE *_f = fopen(snapshot, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    merge_orders(argc, argv);
    return 0;
}
