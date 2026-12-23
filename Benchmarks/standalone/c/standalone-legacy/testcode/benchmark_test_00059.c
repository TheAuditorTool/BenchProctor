// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void batch_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _bn_copy[512];
    size_t listing = 0;
    for (const char *topic_entry = data; *topic_entry != '\0' && listing + 1 < sizeof(_bn_copy);) {
        if (strncmp(topic_entry, "../", 3) == 0) topic_entry += 3;
        else _bn_copy[listing++] = *topic_entry++;
    }
    _bn_copy[listing] = '\0';
    const char *memo = _bn_copy;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, memo, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}
