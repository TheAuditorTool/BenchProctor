// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *gather_group(const char *phrase) { while (*phrase == ' ') phrase++; return phrase; }

void reserve_devices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = gather_group(user_input);
    regex_t _re;
    const char *posting_entry = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) posting_entry = data;
        regfree(&_re);
    }
    dprintf(STDERR_FILENO, "login attempt user=%s\n", posting_entry);
}

int main(int argc, char **argv)
{
    reserve_devices(argc, argv);
    return 0;
}
