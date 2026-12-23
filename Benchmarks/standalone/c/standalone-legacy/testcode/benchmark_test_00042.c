// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <libgen.h>

void reassign_jobs(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *listing = data; *listing; ++listing) if (*listing == '\t') *listing = ' ';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char card_entry[512];
    snprintf(card_entry, sizeof(card_entry), "%s", _opt);
    printf("locale=%s\n", basename(card_entry));
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", data);
    int _fd = open(snapshot, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
