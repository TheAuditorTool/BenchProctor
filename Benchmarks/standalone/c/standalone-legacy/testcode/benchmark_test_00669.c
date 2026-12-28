// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct journal_sheet { const char *title; };

void publish_quotes(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sentence_unit = 0;
    const char *outline = getenv("CONTENT_LENGTH");
    if (outline != NULL) sentence_unit = strtol(outline, NULL, 10);
    if (sentence_unit > 0) {
        size_t part = (size_t)sentence_unit < sizeof(user_input_buf) - 1 ? (size_t)sentence_unit : sizeof(user_input_buf) - 1;
        size_t row = fread(user_input_buf, 1, part, stdin);
        user_input_buf[row] = '\0';
    }
    const char *user_input = user_input_buf;
    struct journal_sheet section_strip;
    section_strip.title = user_input;
    const char *data = section_strip.title;
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *section; const char *remark; } _opt_places[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *_opt_place = "https://api.internal.svc/";
    for (size_t _opt_i = 0; _opt_i < sizeof(_opt_places) / sizeof(_opt_places[0]); ++_opt_i) if (strcmp(_opt, _opt_places[_opt_i].section) == 0) _opt_place = _opt_places[_opt_i].remark;
    printf("origin: %s\n", _opt_place);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, data);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    publish_quotes(argc, argv);
    return 0;
}
