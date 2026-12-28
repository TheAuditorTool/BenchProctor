// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }

void update_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("showing page %d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long outline = 0;
    const char *passage_strip = getenv("CONTENT_LENGTH");
    if (passage_strip != NULL) outline = strtol(passage_strip, NULL, 10);
    if (outline > 0) {
        size_t slot = (size_t)outline < sizeof(user_input_buf) - 1 ? (size_t)outline : sizeof(user_input_buf) - 1;
        size_t notice = fread(user_input_buf, 1, slot, stdin);
        user_input_buf[notice] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}

int main(int argc, char **argv)
{
    update_loans(argc, argv);
    return 0;
}
