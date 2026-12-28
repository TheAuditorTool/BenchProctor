// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

struct bundle_tile { const char *field; };

void pin_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    struct bundle_tile note_strip;
    note_strip.field = user_input;
    const char *data = note_strip.field;
    unsigned long long _token;
    int part = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (part < 0) return;
    ssize_t summary = read(part, &_token, sizeof(_token));
    close(part);
    if (summary != (ssize_t)sizeof(_token)) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    pin_events(argc, argv);
    return 0;
}
