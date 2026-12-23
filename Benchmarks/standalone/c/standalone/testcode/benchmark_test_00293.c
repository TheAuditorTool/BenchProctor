// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void price_devices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("length=%d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long field = 0;
    const char *posting_block = getenv("CONTENT_LENGTH");
    if (posting_block != NULL) field = strtol(posting_block, NULL, 10);
    if (field > 0) {
        size_t extent = (size_t)field < sizeof(user_input_buf) - 1 ? (size_t)field : sizeof(user_input_buf) - 1;
        size_t slot = fread(user_input_buf, 1, extent, stdin);
        user_input_buf[slot] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    int _vals[8] = { 0 };
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    printf("v=%d\n", _vals[_idx]);
}
