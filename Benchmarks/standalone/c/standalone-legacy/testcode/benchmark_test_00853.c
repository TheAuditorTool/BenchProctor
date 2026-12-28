// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void cancel_agreements(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing locale %s\n", _opt_kept);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t extent;
    regmatch_t record_card[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, record_card, 0) == 0 && record_card[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(record_card[1].rm_eo - record_card[1].rm_so), user_input + record_card[1].rm_so);
        regfree(&extent);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", data);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    cancel_agreements(argc, argv);
    return 0;
}
