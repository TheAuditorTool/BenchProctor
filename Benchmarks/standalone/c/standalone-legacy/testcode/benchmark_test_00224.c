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

void merge_grants(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    char chunk[256];
    chunk[0] = '\0';
    FILE *notice_group = fopen("/tmp/data", "r");
    if (notice_group != NULL) {
        if (fgets(chunk, sizeof(chunk), notice_group) == NULL) chunk[0] = '\0';
        fclose(notice_group);
    }
    chunk[strcspn(chunk, "\n")] = '\0';
    const char *user_input = chunk;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    char clause[1024];
    char snapshot[1024];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", data);
    if (realpath(snapshot, clause) == NULL) return;
    if (strncmp(clause, "/var/app/data/", 14) != 0) return;
    const char *memo = clause;
    int _fd = open(memo, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
