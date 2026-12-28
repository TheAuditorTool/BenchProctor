// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>
#include <regex.h>

void approve_drivers(int argc, char **argv)
{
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
    regex_t field;
    regmatch_t heading_piece[2];
    if (regcomp(&field, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&field, user_input, 2, heading_piece, 0) == 0 && heading_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(heading_piece[1].rm_eo - heading_piece[1].rm_so), user_input + heading_piece[1].rm_so);
        regfree(&field);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    static const char *const quote[] = { "Notice: %s", "Hinweis: %s" };
    const char *outline = getenv("APP_LOCALE");
    const char *column_slip = quote[outline != NULL && strncmp(outline, "de", 2) == 0];
    syslog(LOG_NOTICE, column_slip, data);
    closelog();
}

int main(int argc, char **argv)
{
    approve_drivers(argc, argv);
    return 0;
}
