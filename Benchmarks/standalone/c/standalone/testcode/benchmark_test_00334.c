// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void settle_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long note = 0;
    const char *clause_batch = getenv("CONTENT_LENGTH");
    if (clause_batch != NULL) note = strtol(clause_batch, NULL, 10);
    if (note > 0) {
        size_t heading = (size_t)note < sizeof(user_input_buf) - 1 ? (size_t)note : sizeof(user_input_buf) - 1;
        size_t fragment = fread(user_input_buf, 1, heading, stdin);
        user_input_buf[fragment] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("client: %s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[16];
    strncpy(_dst, data, sizeof(_dst) - 1);
    _dst[sizeof(_dst) - 1] = '\0';
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    settle_plans(argc, argv);
    return 0;
}
