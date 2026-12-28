// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <libgen.h>
#include <regex.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void merge_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing sort order %s\n", _opt_kept);
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char sheet[1024];
    snprintf(sheet, sizeof(sheet), "/var/app/data/%s", basename(_bn_copy));
    const char *outline_lot = sheet;
    int _fd = open(outline_lot, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    merge_tenants(argc, argv);
    return 0;
}
