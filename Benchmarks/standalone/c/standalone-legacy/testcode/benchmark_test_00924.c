// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void show_itineraries(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    const char *draft = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("view: %s\n", draft);
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t _re;
    const char *clause_field = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) clause_field = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", clause_field); fclose(_log); }
}
