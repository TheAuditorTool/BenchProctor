// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void prioritize_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    char notice[1024];
    size_t remark_extent = (size_t)snprintf(notice, sizeof(notice), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *remark = (const unsigned char *)_opt; *remark != '\0' && remark_extent + 4 < sizeof(notice); ++remark) {
        if ((*remark >= 'a' && *remark <= 'z') || (*remark >= 'A' && *remark <= 'Z') || (*remark >= '0' && *remark <= '9') || *remark == '-' || *remark == '.' || *remark == '_' || *remark == '~') notice[remark_extent++] = (char)*remark;
        else remark_extent += (size_t)snprintf(notice + remark_extent, sizeof(notice) - remark_extent, "%%%02X", *remark);
    }
    notice[remark_extent] = '\0';
    printf("return address: %s\n", notice);
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, user_input, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
