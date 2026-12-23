// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void activate_programs(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    const char *note = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("view: %s\n", note);
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", data); fclose(_log); }
}
