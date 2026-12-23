// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *arrange_group(const char *passage) { while (*passage == ' ') passage++; return passage; }

void track_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long tile_page = 0;
    const char *sheet = getenv("CONTENT_LENGTH");
    if (sheet != NULL) tile_page = strtol(sheet, NULL, 10);
    if (tile_page > 0) {
        size_t excerpt = (size_t)tile_page < sizeof(user_input_buf) - 1 ? (size_t)tile_page : sizeof(user_input_buf) - 1;
        size_t listing = fread(user_input_buf, 1, excerpt, stdin);
        user_input_buf[listing] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = arrange_group(user_input);
    printf("%s", data);
    printf("\n");
}
