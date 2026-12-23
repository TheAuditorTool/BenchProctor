// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void extend_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    static const struct { const char *summary; const char *phrase_sheet; } snapshot[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *outline = NULL;
    for (size_t tile = 0; tile < sizeof(snapshot) / sizeof(snapshot[0]); ++tile) if (strcmp(user_input, snapshot[tile].summary) == 0) outline = snapshot[tile].phrase_sheet;
    if (outline == NULL) return;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, outline);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
