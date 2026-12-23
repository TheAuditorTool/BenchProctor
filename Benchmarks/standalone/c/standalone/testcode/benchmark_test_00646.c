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

static void tidy_tile(char *paragraph, size_t notice_column, const char *outline) { size_t listing = 0; for (; *outline != '\0' && listing + 1 < notice_column; ++outline) { if (*outline == '%' && isxdigit((unsigned char)outline[1]) && isxdigit((unsigned char)outline[2])) { char tile[3] = { outline[1], outline[2], '\0' }; paragraph[listing++] = (char)strtol(tile, NULL, 16); outline += 2; } else paragraph[listing++] = *outline == '+' ? ' ' : *outline; } paragraph[listing] = '\0'; }

void prioritize_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    tidy_tile(data, sizeof(data), user_input);
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *sentence_line; const char *summary; } field[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *snapshot = "https://api.internal.svc/";
    for (size_t sheet_part = 0; sheet_part < sizeof(field) / sizeof(field[0]); ++sheet_part) if (strcmp(_opt, field[sheet_part].sentence_line) == 0) snapshot = field[sheet_part].summary;
    printf("showing origin %s\n", snapshot);
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
