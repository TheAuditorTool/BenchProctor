// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void lock_addresses(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char *_num_end = NULL;
    double _num = strtod(data, &_num_end);
    if (_num_end == data) return;
    char _num_text[32];
    snprintf(_num_text, sizeof(_num_text), "%g", _num);
    const char *arg = _num_text;
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", arg); fclose(_log); }
}
