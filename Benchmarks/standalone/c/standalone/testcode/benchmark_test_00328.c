// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>
#include <regex.h>
#include <pthread.h>

void list_vouchers(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t panel;
    if (pthread_key_create(&panel, NULL) == 0) {
        if (pthread_setspecific(panel, user_input) == 0) data = (const char *)pthread_getspecific(panel);
        pthread_key_delete(panel);
    }
    regex_t _re;
    const char *listing_part = "https://api.internal.svc/data";
    if (regcomp(&_re, "^https?://(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) listing_part = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, listing_part);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    list_vouchers(argc, argv);
    return 0;
}
