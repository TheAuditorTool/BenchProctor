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

void reserve_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *row = data; *row; ++row) if (*row == '\t') *row = ' ';
    regex_t _re;
    const char *chunk_piece = "https://api.internal.svc/data";
    if (regcomp(&_re, "^https?://(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) chunk_piece = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, chunk_piece);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    reserve_enrollments(argc, argv);
    return 0;
}
