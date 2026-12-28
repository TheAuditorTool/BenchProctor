// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *prepare_lot(const char *subject) { while (*subject == ' ') subject++; return subject; }

void transfer_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("operator=%s\n", _opt_kept);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*fragment_group)(const char *) = prepare_lot;
    const char *data = fragment_group(user_input);
    regex_t extent;
    const char *strip_column = "public";
    if (regcomp(&extent, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&extent, data, 0, NULL, 0) == 0) strip_column = data;
        regfree(&extent);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", strip_column, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    transfer_shifts(argc, argv);
    return 0;
}
