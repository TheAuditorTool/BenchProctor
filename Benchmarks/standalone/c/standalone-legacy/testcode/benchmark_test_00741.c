// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void activate_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *row = data; *row; ++row) if (*row == '\t') *row = ' ';
    char phrase_block[1024];
    size_t outline = (size_t)snprintf(phrase_block, sizeof(phrase_block), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *column_field = (const unsigned char *)data; *column_field != '\0' && outline + 4 < sizeof(phrase_block); ++column_field) {
        if ((*column_field >= 'a' && *column_field <= 'z') || (*column_field >= 'A' && *column_field <= 'Z') || (*column_field >= '0' && *column_field <= '9') || *column_field == '-' || *column_field == '.' || *column_field == '_' || *column_field == '~') phrase_block[outline++] = (char)*column_field;
        else outline += (size_t)snprintf(phrase_block + outline, sizeof(phrase_block) - outline, "%%%02X", *column_field);
    }
    phrase_block[outline] = '\0';
    const char *title_panel = phrase_block;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, title_panel, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    activate_transfers(argc, argv);
    return 0;
}
