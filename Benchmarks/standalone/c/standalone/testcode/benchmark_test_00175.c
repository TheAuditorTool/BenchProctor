// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pause_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char *part = NULL;
    double content_lot = strtod(data, &part);
    if (part == data) return;
    char draft[32];
    snprintf(draft, sizeof(draft), "%g", content_lot);
    const char *paragraph_field = draft;
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", paragraph_field); fclose(_log); }
}

int main(int argc, char **argv)
{
    pause_periods(argc, argv);
    return 0;
}
