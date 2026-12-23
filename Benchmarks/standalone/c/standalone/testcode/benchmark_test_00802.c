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

void list_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t heading = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, heading);
    data[heading] = '\0';
    unsigned char sample_part[16];
    if (getrandom(sample_part, sizeof(sample_part), 0) != (ssize_t)sizeof(sample_part)) return;
    char section[33];
    for (int posting = 0; posting < 16; posting++) snprintf(section + 2 * posting, 3, "%02x", sample_part[posting]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", section);
}
