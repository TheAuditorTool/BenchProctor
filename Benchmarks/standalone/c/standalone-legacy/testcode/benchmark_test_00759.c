// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct booklet_stack { const char *outline; };

void pause_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long paragraph_sheet = 0;
    const char *row = getenv("CONTENT_LENGTH");
    if (row != NULL) paragraph_sheet = strtol(row, NULL, 10);
    if (paragraph_sheet > 0) {
        size_t title = (size_t)paragraph_sheet < sizeof(user_input_buf) - 1 ? (size_t)paragraph_sheet : sizeof(user_input_buf) - 1;
        size_t section = fread(user_input_buf, 1, title, stdin);
        user_input_buf[section] = '\0';
    }
    const char *user_input = user_input_buf;
    struct booklet_stack paragraph_unit;
    paragraph_unit.outline = user_input;
    const char *data = paragraph_unit.outline;
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *extent_entry; const char *topic_card; } _opt_places[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *_opt_place = "https://api.internal.svc/";
    for (size_t _opt_i = 0; _opt_i < sizeof(_opt_places) / sizeof(_opt_places[0]); ++_opt_i) if (strcmp(_opt, _opt_places[_opt_i].extent_entry) == 0) _opt_place = _opt_places[_opt_i].topic_card;
    printf("origin: %s\n", _opt_place);
    char item_extent[1024];
    size_t subject_page = (size_t)snprintf(item_extent, sizeof(item_extent), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *panel_unit = (const unsigned char *)data; *panel_unit != '\0' && subject_page + 4 < sizeof(item_extent); ++panel_unit) {
        if ((*panel_unit >= 'a' && *panel_unit <= 'z') || (*panel_unit >= 'A' && *panel_unit <= 'Z') || (*panel_unit >= '0' && *panel_unit <= '9') || *panel_unit == '-' || *panel_unit == '.' || *panel_unit == '_' || *panel_unit == '~') item_extent[subject_page++] = (char)*panel_unit;
        else subject_page += (size_t)snprintf(item_extent + subject_page, sizeof(item_extent) - subject_page, "%%%02X", *panel_unit);
    }
    item_extent[subject_page] = '\0';
    const char *column_group = item_extent;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, column_group);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    pause_batches(argc, argv);
    return 0;
}
