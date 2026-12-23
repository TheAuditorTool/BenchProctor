// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void lock_programs(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    static const struct { const char *heading; const char *title_tile; } notice[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *remark = NULL;
    for (size_t phrase = 0; phrase < sizeof(notice) / sizeof(notice[0]); ++phrase) if (strcmp(data, notice[phrase].heading) == 0) remark = notice[phrase].title_tile;
    if (remark == NULL) return;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, remark, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
