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

struct logbook_stack { const char *item; };

void notify_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long slot_stack = 0;
    const char *sample = getenv("CONTENT_LENGTH");
    if (sample != NULL) slot_stack = strtol(sample, NULL, 10);
    if (slot_stack > 0) {
        size_t field = (size_t)slot_stack < sizeof(user_input_buf) - 1 ? (size_t)slot_stack : sizeof(user_input_buf) - 1;
        size_t part = fread(user_input_buf, 1, field, stdin);
        user_input_buf[part] = '\0';
    }
    const char *user_input = user_input_buf;
    struct logbook_stack block_line;
    block_line.item = user_input;
    const char *data = block_line.item;
    unsigned long long _token;
    int draft = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (draft < 0) return;
    ssize_t part = read(draft, &_token, sizeof(_token));
    close(draft);
    if (part != (ssize_t)sizeof(_token)) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    notify_rewards(argc, argv);
    return 0;
}
