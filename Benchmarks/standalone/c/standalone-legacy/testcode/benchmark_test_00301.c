// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void notify_returns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("client=%ld\n", 1000 / _opt_n);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long fragment = 0;
    const char *card_entry = getenv("CONTENT_LENGTH");
    if (card_entry != NULL) fragment = strtol(card_entry, NULL, 10);
    if (fragment > 0) {
        size_t chunk = (size_t)fragment < sizeof(user_input_buf) - 1 ? (size_t)fragment : sizeof(user_input_buf) - 1;
        size_t column = fread(user_input_buf, 1, chunk, stdin);
        user_input_buf[column] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}

int main(int argc, char **argv)
{
    notify_returns(argc, argv);
    return 0;
}
