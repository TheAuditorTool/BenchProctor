// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void publish_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t sheet = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, sheet);
    data[sheet] = '\0';
    char entry_batch[1024];
    size_t notice = (size_t)snprintf(entry_batch, sizeof(entry_batch), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *extent = (const unsigned char *)data; *extent != '\0' && notice + 4 < sizeof(entry_batch); ++extent) {
        if ((*extent >= 'a' && *extent <= 'z') || (*extent >= 'A' && *extent <= 'Z') || (*extent >= '0' && *extent <= '9') || *extent == '-' || *extent == '.' || *extent == '_' || *extent == '~') entry_batch[notice++] = (char)*extent;
        else notice += (size_t)snprintf(entry_batch + notice, sizeof(entry_batch) - notice, "%%%02X", *extent);
    }
    entry_batch[notice] = '\0';
    const char *phrase = entry_batch;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, phrase);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
