// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct ledger_batch { const char *topic; };

void split_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct ledger_batch note_column;
    note_column.topic = user_input;
    const char *data = note_column.topic;
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing operator %s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t caption = strlen(data);
    memcpy(_dst, data, caption + 1);
    printf("%s\n", _dst);
    free(_dst);
}
