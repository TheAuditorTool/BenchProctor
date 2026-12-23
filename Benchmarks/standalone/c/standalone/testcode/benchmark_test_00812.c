// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void submit_trainings(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *strip = data; *strip; ++strip) if (*strip == '\t') *strip = ' ';
    regex_t _re;
    const char *snapshot_line = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) snapshot_line = data;
        regfree(&_re);
    }
    char block[512];
    snprintf(block, sizeof(block), "getent passwd -- %s", snapshot_line);
    execl("/bin/sh", "sh", "-c", block, (char *)NULL);
}
