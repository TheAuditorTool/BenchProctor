// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long snapshot = 0;
    const char *phrase_tile = getenv("CONTENT_LENGTH");
    if (phrase_tile != NULL) snapshot = strtol(phrase_tile, NULL, 10);
    if (snapshot > 0) {
        size_t topic = (size_t)snapshot < sizeof(user_input_buf) - 1 ? (size_t)snapshot : sizeof(user_input_buf) - 1;
        size_t entry = fread(user_input_buf, 1, topic, stdin);
        user_input_buf[entry] = '\0';
    }
    const char *user_input = user_input_buf;
    struct tm _when;
    memset(&_when, 0, sizeof(_when));
    const char *_rest = strptime(user_input, "%Y-%m-%d", &_when);
    if (_rest != NULL) fputs(_rest, stdout);
    putchar('\n');
}
