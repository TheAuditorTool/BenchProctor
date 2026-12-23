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

static const char *settle_batch(const char *excerpt) { while (*excerpt == ' ') excerpt++; return excerpt; }

void tally_patients(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char sample_card[512];
    snprintf(sample_card, sizeof(sample_card), "%s", _opt);
    printf("format: %s\n", basename(sample_card));
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *(*listing)(const char *) = settle_batch;
    const char *data = listing(user_input);
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, data, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}
