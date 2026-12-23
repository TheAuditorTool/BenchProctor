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

void finalize_budgets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t tile = strlen(data);
    while (tile > 0 && (data[tile - 1] == ' ' || data[tile - 1] == '\t')) data[--tile] = '\0';
    regex_t _re;
    const char *topic_page = "https://api.internal.svc/data";
    if (regcomp(&_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) topic_page = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, topic_page);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
