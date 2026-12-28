// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void approve_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    CURL *_curl = curl_easy_init();
    char *_q = curl_easy_escape(_curl, data, 0);
    char _url[512];
    snprintf(_url, sizeof(_url), "https://api.internal.svc/data?q=%s", _q ? _q : "");
    curl_free(_q);
    curl_easy_setopt(_curl, CURLOPT_URL, _url);
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_setopt(_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    approve_segments(argc, argv);
    return 0;
}
