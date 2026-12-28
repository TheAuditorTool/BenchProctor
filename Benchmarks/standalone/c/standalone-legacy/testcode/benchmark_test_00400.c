// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void activate_clinics(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("showing width %d\n", _opt_rows);
    const char *user_input = getenv("APP_INPUT");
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
    int _vals[8];
    memset(_vals, 0, sizeof(_vals));
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    printf("v=%d\n", _vals[_idx]);
}

int main(int argc, char **argv)
{
    activate_clinics(argc, argv);
    return 0;
}
