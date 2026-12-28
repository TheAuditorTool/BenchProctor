// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void duplicate_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long portion = 0;
    const char *memo_part = getenv("CONTENT_LENGTH");
    if (memo_part != NULL) portion = strtol(memo_part, NULL, 10);
    if (portion > 0) {
        size_t paragraph = (size_t)portion < sizeof(user_input_buf) - 1 ? (size_t)portion : sizeof(user_input_buf) - 1;
        size_t phrase = fread(user_input_buf, 1, paragraph, stdin);
        user_input_buf[phrase] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _len = strlen(data);
    while (_len > 0 && (data[_len - 1] == ' ' || data[_len - 1] == '\t')) data[--_len] = '\0';
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("length: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    duplicate_balances(argc, argv);
    return 0;
}
