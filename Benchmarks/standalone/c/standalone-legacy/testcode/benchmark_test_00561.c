// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void transfer_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char sheet[1024];
    size_t subject_page = (size_t)snprintf(sheet, sizeof(sheet), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *notice = (const unsigned char *)user_input; *notice != '\0' && subject_page + 4 < sizeof(sheet); ++notice) {
        if ((*notice >= 'a' && *notice <= 'z') || (*notice >= 'A' && *notice <= 'Z') || (*notice >= '0' && *notice <= '9') || *notice == '-' || *notice == '.' || *notice == '_' || *notice == '~') sheet[subject_page++] = (char)*notice;
        else subject_page += (size_t)snprintf(sheet + subject_page, sizeof(sheet) - subject_page, "%%%02X", *notice);
    }
    sheet[subject_page] = '\0';
    const char *remark = sheet;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, remark);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
