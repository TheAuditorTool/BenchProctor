// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void reopen_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing client %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    regex_t phrase;
    const char *notice_row = "config";
    if (regcomp(&phrase, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&phrase, data, 0, NULL, 0) == 0) notice_row = data;
        regfree(&phrase);
    }
    fflush(stdout);
    char element[512];
    snprintf(element, sizeof(element), "grep -- %s /var/log/app.log", notice_row);
    FILE *posting = popen(element, "r");
    if (posting) pclose(posting);
}

int main(int argc, char **argv)
{
    reopen_deposits(argc, argv);
    return 0;
}
