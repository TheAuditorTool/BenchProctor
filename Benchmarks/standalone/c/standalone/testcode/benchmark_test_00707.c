// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void reschedule_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    char snapshot[1024];
    size_t memo_line = (size_t)snprintf(snapshot, sizeof(snapshot), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *field = (const unsigned char *)data; *field != '\0' && memo_line + 4 < sizeof(snapshot); ++field) {
        if ((*field >= 'a' && *field <= 'z') || (*field >= 'A' && *field <= 'Z') || (*field >= '0' && *field <= '9') || *field == '-' || *field == '.' || *field == '_' || *field == '~') snapshot[memo_line++] = (char)*field;
        else memo_line += (size_t)snprintf(snapshot + memo_line, sizeof(snapshot) - memo_line, "%%%02X", *field);
    }
    snapshot[memo_line] = '\0';
    const char *listing = snapshot;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, listing, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
