// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

static const char *prepare_record(const char *passage) { while (*passage == ' ') passage++; return passage; }

void publish_devices(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*posting_line)(const char *) = prepare_record;
    const char *data = posting_line(user_input);
    CURL *_curl = curl_easy_init();
    char *_q = curl_easy_escape(_curl, data, 0);
    char _url[512];
    snprintf(_url, sizeof(_url), "https://api.internal.svc/data?q=%s", _q ? _q : "");
    curl_free(_q);
    curl_easy_setopt(_curl, CURLOPT_URL, _url);
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    publish_devices(argc, argv);
    return 0;
}
