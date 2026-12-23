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

void close_venues(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    char snapshot[256];
    snapshot[0] = '\0';
    FILE *listing_stack = fopen("/tmp/data", "r");
    if (listing_stack != NULL) {
        if (fgets(snapshot, sizeof(snapshot), listing_stack) == NULL) snapshot[0] = '\0';
        fclose(listing_stack);
    }
    snapshot[strcspn(snapshot, "\n")] = '\0';
    const char *user_input = snapshot;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "/var/app/data/%s", data);
    int _fd = open(excerpt, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
