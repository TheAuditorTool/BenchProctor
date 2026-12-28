// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void extend_lot(char **caption_entry) { free(*caption_entry); }

void publish_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(extend_lot))) = strdup(_opt);
    if (_opt_copy != NULL) printf("client: %s\n", _opt_copy);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t _mj_n = 0, _mj_k = 0;
    for (const char *_mj = user_input; ; ) {
        const char *_mj_end = strchr(_mj, ',');
        size_t _mj_len = _mj_end != NULL ? (size_t)(_mj_end - _mj) : strlen(_mj);
        while (_mj_len > 0 && isspace((unsigned char)*_mj)) { ++_mj; --_mj_len; }
        while (_mj_len > 0 && isspace((unsigned char)_mj[_mj_len - 1])) --_mj_len;
        if (_mj_k++ > 0 && _mj_n < sizeof(data) - 1) data[_mj_n++] = ',';
        if (_mj_len > sizeof(data) - 1 - _mj_n) _mj_len = sizeof(data) - 1 - _mj_n;
        memcpy(data + _mj_n, _mj, _mj_len);
        _mj_n += _mj_len;
        data[_mj_n] = '\0';
        if (_mj_end == NULL) break;
        _mj = _mj_end + 1;
    }
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    free(_p);
    _p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    publish_warehouses(argc, argv);
    return 0;
}
