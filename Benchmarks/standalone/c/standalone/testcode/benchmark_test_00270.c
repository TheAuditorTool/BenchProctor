// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct leaflet_extent { const char *note; };

void close_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    struct leaflet_extent card_leaf;
    card_leaf.note = user_input;
    const char *data = card_leaf.note;
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char strip[1024];
    size_t column = (size_t)snprintf(strip, sizeof(strip), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *sheet = (const unsigned char *)_opt; *sheet != '\0' && column + 4 < sizeof(strip); ++sheet) {
        if ((*sheet >= 'a' && *sheet <= 'z') || (*sheet >= 'A' && *sheet <= 'Z') || (*sheet >= '0' && *sheet <= '9') || *sheet == '-' || *sheet == '.' || *sheet == '_' || *sheet == '~') strip[column++] = (char)*sheet;
        else column += (size_t)snprintf(strip + column, sizeof(strip) - column, "%%%02X", *sheet);
    }
    strip[column] = '\0';
    printf("showing origin %s\n", strip);
    static const struct { const char *field_strip; const char *tile_group; } chunk_lot[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *strip_leaf = NULL;
    for (size_t phrase_card = 0; phrase_card < sizeof(chunk_lot) / sizeof(chunk_lot[0]); ++phrase_card) if (strcmp(data, chunk_lot[phrase_card].field_strip) == 0) strip_leaf = chunk_lot[phrase_card].tile_group;
    if (strip_leaf == NULL) return;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, strip_leaf, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    close_listings(argc, argv);
    return 0;
}
