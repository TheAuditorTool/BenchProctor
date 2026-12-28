// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void split_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char strip[1024];
    size_t item_batch = (size_t)snprintf(strip, sizeof(strip), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *note = (const unsigned char *)data; *note != '\0' && item_batch + 4 < sizeof(strip); ++note) {
        if ((*note >= 'a' && *note <= 'z') || (*note >= 'A' && *note <= 'Z') || (*note >= '0' && *note <= '9') || *note == '-' || *note == '.' || *note == '_' || *note == '~') strip[item_batch++] = (char)*note;
        else item_batch += (size_t)snprintf(strip + item_batch, sizeof(strip) - item_batch, "%%%02X", *note);
    }
    strip[item_batch] = '\0';
    const char *cell_field = strip;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, cell_field);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    split_categories(argc, argv);
    return 0;
}
