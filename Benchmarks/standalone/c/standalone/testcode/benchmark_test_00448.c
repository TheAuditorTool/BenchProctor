// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void split_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("showing page %ld\n", 1000 / _opt_n);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long row = 0;
    const char *content_record = getenv("CONTENT_LENGTH");
    if (content_record != NULL) row = strtol(content_record, NULL, 10);
    if (row > 0) {
        size_t section = (size_t)row < sizeof(user_input_buf) - 1 ? (size_t)row : sizeof(user_input_buf) - 1;
        size_t notice = fread(user_input_buf, 1, section, stdin);
        user_input_buf[notice] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d == 0) return;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}
