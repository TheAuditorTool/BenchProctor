// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void summarize_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    static const struct { const char *outline; const char *phrase_row; } summary[] = { { "orders", "https://api.internal.svc/orders" }, { "account", "https://cdn.internal.svc/account" } };
    const char *field = "https://api.internal.svc/";
    for (size_t listing = 0; listing < sizeof(summary) / sizeof(summary[0]); ++listing) if (strcmp(_opt, summary[listing].outline) == 0) field = summary[listing].phrase_row;
    printf("return address=%s\n", field);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    char posting_batch[1024];
    size_t paragraph = (size_t)snprintf(posting_batch, sizeof(posting_batch), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *tile = (const unsigned char *)data; *tile != '\0' && paragraph + 4 < sizeof(posting_batch); ++tile) {
        if ((*tile >= 'a' && *tile <= 'z') || (*tile >= 'A' && *tile <= 'Z') || (*tile >= '0' && *tile <= '9') || *tile == '-' || *tile == '.' || *tile == '_' || *tile == '~') posting_batch[paragraph++] = (char)*tile;
        else paragraph += (size_t)snprintf(posting_batch + paragraph, sizeof(posting_batch) - paragraph, "%%%02X", *tile);
    }
    posting_batch[paragraph] = '\0';
    const char *snapshot = posting_batch;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, snapshot);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
