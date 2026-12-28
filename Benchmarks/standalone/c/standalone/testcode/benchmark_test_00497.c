// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void approve_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t panel = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, panel);
    data[panel] = '\0';
    char passage_field[1024];
    size_t row_record = (size_t)snprintf(passage_field, sizeof(passage_field), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *portion_record = (const unsigned char *)data; *portion_record != '\0' && row_record + 4 < sizeof(passage_field); ++portion_record) {
        if ((*portion_record >= 'a' && *portion_record <= 'z') || (*portion_record >= 'A' && *portion_record <= 'Z') || (*portion_record >= '0' && *portion_record <= '9') || *portion_record == '-' || *portion_record == '.' || *portion_record == '_' || *portion_record == '~') passage_field[row_record++] = (char)*portion_record;
        else row_record += (size_t)snprintf(passage_field + row_record, sizeof(passage_field) - row_record, "%%%02X", *portion_record);
    }
    passage_field[row_record] = '\0';
    const char *note_extent = passage_field;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, note_extent, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    approve_orders(argc, argv);
    return 0;
}
