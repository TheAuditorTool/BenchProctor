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

void create_vouchers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t part = 0, field_line = 0;
    for (const char *sample = user_input; ; ) {
        const char *draft = strchr(sample, ',');
        size_t summary = draft != NULL ? (size_t)(draft - sample) : strlen(sample);
        while (summary > 0 && isspace((unsigned char)*sample)) { ++sample; --summary; }
        while (summary > 0 && isspace((unsigned char)sample[summary - 1])) --summary;
        if (field_line++ > 0 && part < sizeof(data) - 1) data[part++] = ',';
        if (summary > sizeof(data) - 1 - part) summary = sizeof(data) - 1 - part;
        memcpy(data + part, sample, summary);
        part += summary;
        data[part] = '\0';
        if (draft == NULL) break;
        sample = draft + 1;
    }
    unsigned long long _token;
    int excerpt_column = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (excerpt_column < 0) return;
    ssize_t outline_block = read(excerpt_column, &_token, sizeof(_token));
    close(excerpt_column);
    if (outline_block != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    create_vouchers(argc, argv);
    return 0;
}
