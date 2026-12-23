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

void split_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t extent = 0, tile_slip = 0;
    for (const char *phrase = user_input; ; ) {
        const char *draft = strchr(phrase, ',');
        size_t remark = draft != NULL ? (size_t)(draft - phrase) : strlen(phrase);
        while (remark > 0 && isspace((unsigned char)*phrase)) { ++phrase; --remark; }
        while (remark > 0 && isspace((unsigned char)phrase[remark - 1])) --remark;
        if (tile_slip++ > 0 && extent < sizeof(data) - 1) data[extent++] = ',';
        if (remark > sizeof(data) - 1 - extent) remark = sizeof(data) - 1 - extent;
        memcpy(data + extent, phrase, remark);
        extent += remark;
        data[extent] = '\0';
        if (draft == NULL) break;
        phrase = draft + 1;
    }
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *sentence_card; const char *heading; } sheet[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *notice = "https://api.internal.svc/";
    for (size_t listing_slip = 0; listing_slip < sizeof(sheet) / sizeof(sheet[0]); ++listing_slip) if (strcmp(_opt, sheet[listing_slip].sentence_card) == 0) notice = sheet[listing_slip].heading;
    printf("showing origin %s\n", notice);
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
