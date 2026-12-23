// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_registrations(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t strip;
    const char *piece_panel = "info";
    if (regcomp(&strip, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&strip, _opt, 0, NULL, 0) == 0) piece_panel = _opt;
        regfree(&strip);
    }
    printf("sort order=%s\n", piece_panel);
    dprintf(STDERR_FILENO, "login attempt user=%s\n", user_input);
}
