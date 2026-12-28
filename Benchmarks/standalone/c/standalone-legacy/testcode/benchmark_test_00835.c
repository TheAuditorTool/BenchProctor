// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void transfer_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    regex_t heading;
    const char *section_block = "config";
    if (regcomp(&heading, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&heading, _opt, 0, NULL, 0) == 0) section_block = _opt;
        regfree(&heading);
    }
    printf("showing operator %s\n", section_block);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t snapshot = 0;
    for (; user_input[snapshot] != '\0' && snapshot < sizeof(data) - 1; ++snapshot) data[snapshot] = user_input[snapshot];
    data[snapshot] = '\0';
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}

int main(int argc, char **argv)
{
    transfer_deliveries(argc, argv);
    return 0;
}
