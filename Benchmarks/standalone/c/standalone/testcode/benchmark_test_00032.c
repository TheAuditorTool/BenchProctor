// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void notify_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t slot = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, slot);
    data[slot] = '\0';
    regex_t _re;
    const char *element_group = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) element_group = data;
        regfree(&_re);
    }
    dprintf(STDERR_FILENO, "login attempt user=%s\n", element_group);
}
