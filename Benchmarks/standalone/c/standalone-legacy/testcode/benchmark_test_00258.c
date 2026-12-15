// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void suspend_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    static const struct { const char *name; const char *target; } _destinations[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *arg = NULL;
    for (size_t _d = 0; _d < sizeof(_destinations) / sizeof(_destinations[0]); ++_d) if (strcmp(data, _destinations[_d].name) == 0) arg = _destinations[_d].target;
    if (arg == NULL) return;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, arg, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
