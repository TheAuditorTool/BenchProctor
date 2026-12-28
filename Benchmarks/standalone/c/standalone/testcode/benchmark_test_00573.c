// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void plan_teams(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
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
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("showing locale %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) { free(_p); return; }
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    plan_teams(argc, argv);
    return 0;
}
