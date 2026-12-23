// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct gazette_strip { const char *summary; };

void settle_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct gazette_strip paragraph_record;
    paragraph_record.summary = user_input;
    const char *data = paragraph_record.summary;
    char listing[1024];
    size_t field = (size_t)snprintf(listing, sizeof(listing), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *outline = (const unsigned char *)data; *outline != '\0' && field + 4 < sizeof(listing); ++outline) {
        if ((*outline >= 'a' && *outline <= 'z') || (*outline >= 'A' && *outline <= 'Z') || (*outline >= '0' && *outline <= '9') || *outline == '-' || *outline == '.' || *outline == '_' || *outline == '~') listing[field++] = (char)*outline;
        else field += (size_t)snprintf(listing + field, sizeof(listing) - field, "%%%02X", *outline);
    }
    listing[field] = '\0';
    const char *strip_block = listing;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, strip_block, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
