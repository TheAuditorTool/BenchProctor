// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <regex.h>

void schedule_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t record = 0;
    for (; user_input[record] != '\0' && record < sizeof(data) - 1; ++record) data[record] = user_input[record];
    data[record] = '\0';
    regex_t caption_extent;
    const char *sheet = "config";
    if (regcomp(&caption_extent, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&caption_extent, data, 0, NULL, 0) == 0) sheet = data;
        regfree(&caption_extent);
    }
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", sheet);
    int _fd = open(snapshot, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    schedule_warehouses(argc, argv);
    return 0;
}
