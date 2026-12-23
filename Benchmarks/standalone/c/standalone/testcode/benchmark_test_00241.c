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

static void recast_card(char *title, size_t text_lot, const char *record) { size_t segment = 0; for (; *record != '\0' && segment + 1 < text_lot; ++record) { if (*record == '%' && isxdigit((unsigned char)record[1]) && isxdigit((unsigned char)record[2])) { char element[3] = { record[1], record[2], '\0' }; title[segment++] = (char)strtol(element, NULL, 16); record += 2; } else title[segment++] = *record == '+' ? ' ' : *record; } title[segment] = '\0'; }

void rate_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    recast_card(data, sizeof(data), user_input);
    CURL *_curl = curl_easy_init();
    char *_q = curl_easy_escape(_curl, data, 0);
    char _url[512];
    snprintf(_url, sizeof(_url), "https://api.internal.svc/data?q=%s", _q ? _q : "");
    curl_free(_q);
    curl_easy_setopt(_curl, CURLOPT_URL, _url);
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_setopt(_curl, CURLOPT_CAINFO, "/etc/app/tls/ca.pem");
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
