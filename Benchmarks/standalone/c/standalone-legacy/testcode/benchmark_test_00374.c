// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void hold_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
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
