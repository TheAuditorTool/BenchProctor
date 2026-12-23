// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void pause_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("operator: %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t row = 0;
    for (; user_input[row] != '\0' && row < sizeof(data) - 1; ++row) data[row] = user_input[row];
    data[row] = '\0';
    fflush(stdout);
    char fragment_lot[512];
    snprintf(fragment_lot, sizeof(fragment_lot), "getent passwd -- %s", data);
    execl("/bin/sh", "sh", "-c", fragment_lot, (char *)NULL);
}
