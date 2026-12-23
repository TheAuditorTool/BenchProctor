// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>
#include <regex.h>

void lock_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *phrase; const char *detail_unit; } draft[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *heading = "https://api.internal.svc/";
    for (size_t sheet = 0; sheet < sizeof(draft) / sizeof(draft[0]); ++sheet) if (strcmp(_opt, draft[sheet].phrase) == 0) heading = draft[sheet].detail_unit;
    printf("showing origin %s\n", heading);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t excerpt_card;
    regmatch_t notice[2];
    if (regcomp(&excerpt_card, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&excerpt_card, user_input, 2, notice, 0) == 0 && notice[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(notice[1].rm_eo - notice[1].rm_so), user_input + notice[1].rm_so);
        regfree(&excerpt_card);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, data);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
