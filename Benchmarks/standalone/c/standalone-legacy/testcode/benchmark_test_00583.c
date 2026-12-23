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
#include <libgen.h>

void publish_pledges(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *excerpt = data; *excerpt; ++excerpt) if (*excerpt == '\t') *excerpt = ' ';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char card_strip[512];
    snprintf(card_strip, sizeof(card_strip), "%s", _opt);
    printf("locale=%s\n", basename(card_strip));
    regex_t listing;
    const char *snapshot = "config";
    if (regcomp(&listing, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&listing, data, 0, NULL, 0) == 0) snapshot = data;
        regfree(&listing);
    }
    char clause[512];
    snprintf(clause, sizeof(clause), "/var/app/data/%s", snapshot);
    int _fd = open(clause, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
