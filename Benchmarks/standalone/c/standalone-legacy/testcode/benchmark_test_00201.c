// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void extend_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t part = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, part);
    data[part] = '\0';
    static const struct { const char *record_block; const char *excerpt; } section[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *row = NULL;
    for (size_t topic_sheet = 0; topic_sheet < sizeof(section) / sizeof(section[0]); ++topic_sheet) if (strcmp(data, section[topic_sheet].record_block) == 0) row = section[topic_sheet].excerpt;
    if (row == NULL) return;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, row, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    extend_loans(argc, argv);
    return 0;
}
