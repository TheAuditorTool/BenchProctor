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

void archive_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot = strlen(data);
    while (snapshot > 0 && (data[snapshot - 1] == ' ' || data[snapshot - 1] == '\t')) data[--snapshot] = '\0';
    regex_t _re;
    const char *draft_card = "https://api.internal.svc/data";
    if (regcomp(&_re, "^https?://(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) draft_card = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, draft_card);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
