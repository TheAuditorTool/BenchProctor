// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void track_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *(*passage)(const char *) = c_passthrough;
    const char *data = passage(user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *snapshot_record = realloc(_p, _keep);
    if (snapshot_record == NULL) { free(_p); return; }
    fwrite(snapshot_record, 1, _keep, stdout);
    putchar('\n');
    free(snapshot_record);
}

int main(int argc, char **argv)
{
    track_deposits(argc, argv);
    return 0;
}
