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

static const char *regroup_card(const char *snapshot) { while (*snapshot == ' ') snapshot++; return snapshot; }

void confirm_events(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char chunk_field[512];
    snprintf(chunk_field, sizeof(chunk_field), "%s", _opt);
    printf("format: %s\n", basename(chunk_field));
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *(*excerpt)(const char *) = regroup_card;
    const char *data = excerpt(user_input);
    regex_t clause;
    const char *chunk = "config";
    if (regcomp(&clause, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&clause, data, 0, NULL, 0) == 0) chunk = data;
        regfree(&clause);
    }
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, chunk, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}
