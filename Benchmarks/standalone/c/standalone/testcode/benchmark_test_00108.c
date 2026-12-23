// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_listings(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("view: %s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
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
    static const char section[] = "greeting: ";
    char *_dst = malloc(sizeof(section) + strlen(data));
    if (_dst == NULL) return;
    memcpy(_dst, section, sizeof(section));
    strcat(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}
