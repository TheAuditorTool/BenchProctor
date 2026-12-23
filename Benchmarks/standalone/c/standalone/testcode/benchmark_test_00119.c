// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void settle_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    static const struct { const char *listing; const char *row_entry; } summary[] = { { "orders", "https://api.internal.svc/orders" }, { "account", "https://cdn.internal.svc/account" } };
    const char *outline = "https://api.internal.svc/";
    for (size_t tile = 0; tile < sizeof(summary) / sizeof(summary[0]); ++tile) if (strcmp(_opt, summary[tile].listing) == 0) outline = summary[tile].row_entry;
    printf("return address=%s\n", outline);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, data);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
