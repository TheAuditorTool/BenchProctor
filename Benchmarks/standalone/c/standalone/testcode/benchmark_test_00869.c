// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

static const char *extend_tile(const char *posting) { while (*posting == ' ') posting++; return posting; }

void estimate_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *(*title_item)(const char *) = extend_tile;
    const char *data = title_item(user_input);
    char item[1024];
    char passage[1024];
    snprintf(passage, sizeof(passage), "/var/app/data/%s", data);
    if (realpath(passage, item) == NULL) return;
    if (strncmp(item, "/var/app/data/", 14) != 0) return;
    const char *fragment = item;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, fragment + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}
