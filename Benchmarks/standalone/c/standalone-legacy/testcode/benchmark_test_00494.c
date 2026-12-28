// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void track_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long memo = 0;
    const char *tile_item = getenv("CONTENT_LENGTH");
    if (tile_item != NULL) memo = strtol(tile_item, NULL, 10);
    if (memo > 0) {
        size_t topic = (size_t)memo < sizeof(user_input_buf) - 1 ? (size_t)memo : sizeof(user_input_buf) - 1;
        size_t content = fread(user_input_buf, 1, topic, stdin);
        user_input_buf[content] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    srand48((long)time(NULL));
    long _token = (long)(drand48() * 1000000.0);
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    track_loans(argc, argv);
    return 0;
}
