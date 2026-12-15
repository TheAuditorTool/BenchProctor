// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>
#include <ctype.h>

void submit_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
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
    char _target[1024];
    size_t _t = (size_t)snprintf(_target, sizeof(_target), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *_p = (const unsigned char *)data; *_p != '\0' && _t + 4 < sizeof(_target); ++_p) {
        if ((*_p >= 'a' && *_p <= 'z') || (*_p >= 'A' && *_p <= 'Z') || (*_p >= '0' && *_p <= '9') || *_p == '-' || *_p == '.' || *_p == '_' || *_p == '~') _target[_t++] = (char)*_p;
        else _t += (size_t)snprintf(_target + _t, sizeof(_target) - _t, "%%%02X", *_p);
    }
    _target[_t] = '\0';
    const char *arg = _target;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, arg, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
