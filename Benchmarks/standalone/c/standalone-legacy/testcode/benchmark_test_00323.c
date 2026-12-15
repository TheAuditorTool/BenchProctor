// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void transfer_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _target[1024];
    size_t _t = (size_t)snprintf(_target, sizeof(_target), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *_p = (const unsigned char *)data; *_p != '\0' && _t + 4 < sizeof(_target); ++_p) {
        if ((*_p >= 'a' && *_p <= 'z') || (*_p >= 'A' && *_p <= 'Z') || (*_p >= '0' && *_p <= '9') || *_p == '-' || *_p == '.' || *_p == '_' || *_p == '~') _target[_t++] = (char)*_p;
        else _t += (size_t)snprintf(_target + _t, sizeof(_target) - _t, "%%%02X", *_p);
    }
    _target[_t] = '\0';
    const char *arg = _target;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, arg);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
