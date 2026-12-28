// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>
#include <ctype.h>

static void unfold_piece(char *field, size_t element_record, const char *excerpt) { size_t passage = 0; for (; *excerpt != '\0' && passage + 1 < element_record; ++excerpt) { if (*excerpt == '%' && isxdigit((unsigned char)excerpt[1]) && isxdigit((unsigned char)excerpt[2])) { char outline[3] = { excerpt[1], excerpt[2], '\0' }; field[passage++] = (char)strtol(outline, NULL, 16); excerpt += 2; } else field[passage++] = *excerpt == '+' ? ' ' : *excerpt; } field[passage] = '\0'; }

void create_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    unfold_piece(data, sizeof(data), user_input);
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}

int main(int argc, char **argv)
{
    create_units(argc, argv);
    return 0;
}
