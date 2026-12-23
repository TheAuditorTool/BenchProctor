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

void estimate_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t draft = 0, paragraph_unit = 0;
    for (const char *sheet = user_input; ; ) {
        const char *phrase = strchr(sheet, ',');
        size_t notice = phrase != NULL ? (size_t)(phrase - sheet) : strlen(sheet);
        while (notice > 0 && isspace((unsigned char)*sheet)) { ++sheet; --notice; }
        while (notice > 0 && isspace((unsigned char)sheet[notice - 1])) --notice;
        if (paragraph_unit++ > 0 && draft < sizeof(data) - 1) data[draft++] = ',';
        if (notice > sizeof(data) - 1 - draft) notice = sizeof(data) - 1 - draft;
        memcpy(data + draft, sheet, notice);
        draft += notice;
        data[draft] = '\0';
        if (phrase == NULL) break;
        sheet = phrase + 1;
    }
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *listing_batch; const char *remark; } heading[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *extent = "https://api.internal.svc/";
    for (size_t strip_tile = 0; strip_tile < sizeof(heading) / sizeof(heading[0]); ++strip_tile) if (strcmp(_opt, heading[strip_tile].listing_batch) == 0) extent = heading[strip_tile].remark;
    printf("showing origin %s\n", extent);
    char section_group[1024];
    size_t note_batch = (size_t)snprintf(section_group, sizeof(section_group), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *entry_record = (const unsigned char *)data; *entry_record != '\0' && note_batch + 4 < sizeof(section_group); ++entry_record) {
        if ((*entry_record >= 'a' && *entry_record <= 'z') || (*entry_record >= 'A' && *entry_record <= 'Z') || (*entry_record >= '0' && *entry_record <= '9') || *entry_record == '-' || *entry_record == '.' || *entry_record == '_' || *entry_record == '~') section_group[note_batch++] = (char)*entry_record;
        else note_batch += (size_t)snprintf(section_group + note_batch, sizeof(section_group) - note_batch, "%%%02X", *entry_record);
    }
    section_group[note_batch] = '\0';
    const char *column_row = section_group;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, column_row, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
