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

static void extend_line(char *outline, size_t slot_panel, const char *tile) { size_t listing = 0; for (; *tile != '\0' && listing + 1 < slot_panel; ++tile) { if (*tile == '%' && isxdigit((unsigned char)tile[1]) && isxdigit((unsigned char)tile[2])) { char field[3] = { tile[1], tile[2], '\0' }; outline[listing++] = (char)strtol(field, NULL, 16); tile += 2; } else outline[listing++] = *tile == '+' ? ' ' : *tile; } outline[listing] = '\0'; }

void rate_rentals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    extend_line(data, sizeof(data), user_input);
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *fragment_part; const char *summary; } paragraph[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *snapshot = "https://api.internal.svc/";
    for (size_t memo_sheet = 0; memo_sheet < sizeof(paragraph) / sizeof(paragraph[0]); ++memo_sheet) if (strcmp(_opt, paragraph[memo_sheet].fragment_part) == 0) snapshot = paragraph[memo_sheet].summary;
    printf("showing origin %s\n", snapshot);
    char row_part[1024];
    size_t summary_unit = (size_t)snprintf(row_part, sizeof(row_part), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *sheet_record = (const unsigned char *)data; *sheet_record != '\0' && summary_unit + 4 < sizeof(row_part); ++sheet_record) {
        if ((*sheet_record >= 'a' && *sheet_record <= 'z') || (*sheet_record >= 'A' && *sheet_record <= 'Z') || (*sheet_record >= '0' && *sheet_record <= '9') || *sheet_record == '-' || *sheet_record == '.' || *sheet_record == '_' || *sheet_record == '~') row_part[summary_unit++] = (char)*sheet_record;
        else summary_unit += (size_t)snprintf(row_part + summary_unit, sizeof(row_part) - summary_unit, "%%%02X", *sheet_record);
    }
    row_part[summary_unit] = '\0';
    const char *page_stack = row_part;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, page_stack, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
