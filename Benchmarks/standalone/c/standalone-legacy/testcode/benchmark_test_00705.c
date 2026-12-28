// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reserve_accounts(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t snapshot;
    const char *phrase_slip = "info";
    if (regcomp(&snapshot, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&snapshot, _opt, 0, NULL, 0) == 0) phrase_slip = _opt;
        regfree(&snapshot);
    }
    printf("sort order: %s\n", phrase_slip);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t paragraph;
    regmatch_t heading[2];
    if (regcomp(&paragraph, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&paragraph, user_input, 2, heading, 0) == 0 && heading[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(heading[1].rm_eo - heading[1].rm_so), user_input + heading[1].rm_so);
        regfree(&paragraph);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", data); fclose(_log); }
}

int main(int argc, char **argv)
{
    reserve_accounts(argc, argv);
    return 0;
}
