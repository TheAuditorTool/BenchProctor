// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void plan_returns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long caption = 0;
    const char *extent_stack = getenv("CONTENT_LENGTH");
    if (extent_stack != NULL) caption = strtol(extent_stack, NULL, 10);
    if (caption > 0) {
        size_t summary = (size_t)caption < sizeof(user_input_buf) - 1 ? (size_t)caption : sizeof(user_input_buf) - 1;
        size_t content = fread(user_input_buf, 1, summary, stdin);
        user_input_buf[content] = '\0';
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
    size_t notice = strlen(data);
    memcpy(_dst, data, notice + 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    plan_returns(argc, argv);
    return 0;
}
