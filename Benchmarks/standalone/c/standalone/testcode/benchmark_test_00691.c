// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct volume_panel { const char *strip; };

void settle_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    struct volume_panel content_slip;
    content_slip.strip = user_input;
    const char *data = content_slip.strip;
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char slot[1024];
    size_t sheet = (size_t)snprintf(slot, sizeof(slot), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *panel = (const unsigned char *)_opt; *panel != '\0' && sheet + 4 < sizeof(slot); ++panel) {
        if ((*panel >= 'a' && *panel <= 'z') || (*panel >= 'A' && *panel <= 'Z') || (*panel >= '0' && *panel <= '9') || *panel == '-' || *panel == '.' || *panel == '_' || *panel == '~') slot[sheet++] = (char)*panel;
        else sheet += (size_t)snprintf(slot + sheet, sizeof(slot) - sheet, "%%%02X", *panel);
    }
    slot[sheet] = '\0';
    printf("showing origin %s\n", slot);
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    settle_reviews(argc, argv);
    return 0;
}
