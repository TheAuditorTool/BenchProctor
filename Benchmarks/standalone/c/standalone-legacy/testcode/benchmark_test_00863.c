// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void reschedule_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *part = data; *part; ++part) if (*part == '\t') *part = ' ';
    static const struct { const char *part_tile; const char *title; } remark[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *row = NULL;
    for (size_t block_lot = 0; block_lot < sizeof(remark) / sizeof(remark[0]); ++block_lot) if (strcmp(data, remark[block_lot].part_tile) == 0) row = remark[block_lot].title;
    if (row == NULL) return;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, row);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    reschedule_facilities(argc, argv);
    return 0;
}
