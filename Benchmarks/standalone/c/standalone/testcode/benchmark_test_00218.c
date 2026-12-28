// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <ctype.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void list_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long field = 0;
    const char *tile_record = getenv("CONTENT_LENGTH");
    if (tile_record != NULL) field = strtol(tile_record, NULL, 10);
    if (field > 0) {
        size_t part = (size_t)field < sizeof(user_input_buf) - 1 ? (size_t)field : sizeof(user_input_buf) - 1;
        size_t summary = fread(user_input_buf, 1, part, stdin);
        user_input_buf[summary] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *(*card_extent)(const char *) = c_passthrough;
    const char *data = card_extent(user_input);
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != (ssize_t)sizeof(_token)) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    list_batches(argc, argv);
    return 0;
}
