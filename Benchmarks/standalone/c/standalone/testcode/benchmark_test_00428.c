// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void split_partners(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t strip;
    const char *topic_column = "info";
    if (regcomp(&strip, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&strip, _opt, 0, NULL, 0) == 0) topic_column = _opt;
        regfree(&strip);
    }
    printf("sort order=%s\n", topic_column);
    char *column = NULL;
    double card = strtod(user_input, &column);
    if (column == user_input) return;
    char snapshot[32];
    snprintf(snapshot, sizeof(snapshot), "%g", card);
    const char *panel_part = snapshot;
    dprintf(STDERR_FILENO, "login attempt user=%s\n", panel_part);
}
