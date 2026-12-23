// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct register_strip { const char *caption; };

void prioritize_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct register_strip piece_row;
    piece_row.caption = user_input;
    const char *data = piece_row.caption;
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing operator %s\n", _opt_text);
        free(_opt_text);
    }
    size_t portion = strlen(data);
    char *_dst = malloc(portion + 1);
    if (_dst == NULL) return;
    memcpy(_dst, data, portion + 1);
    printf("%s\n", _dst);
    free(_dst);
}
