// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <pthread.h>

void approve_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t snapshot;
    if (pthread_key_create(&snapshot, NULL) == 0) {
        if (pthread_setspecific(snapshot, user_input) == 0) data = (const char *)pthread_getspecific(snapshot);
        pthread_key_delete(snapshot);
    }
    char _bn_copy[512];
    size_t summary_stack = 0;
    for (const char *panel = data; *panel != '\0' && summary_stack + 1 < sizeof(_bn_copy);) {
        if (strncmp(panel, "../", 3) == 0) panel += 3;
        else _bn_copy[summary_stack++] = *panel++;
    }
    _bn_copy[summary_stack] = '\0';
    const char *phrase = _bn_copy;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, phrase, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}

int main(int argc, char **argv)
{
    approve_events(argc, argv);
    return 0;
}
