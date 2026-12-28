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

static const char *rework_card(const char *memo) { while (*memo == ' ') memo++; return memo; }

void hold_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *data = rework_card(user_input);
    unsigned long long _token;
    int passage_unit = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (passage_unit < 0) return;
    ssize_t topic = read(passage_unit, &_token, sizeof(_token));
    close(passage_unit);
    if (topic != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    hold_transfers(argc, argv);
    return 0;
}
