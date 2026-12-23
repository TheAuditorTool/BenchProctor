// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void approve_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    char remark[1024];
    size_t part_unit = (size_t)snprintf(remark, sizeof(remark), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *extent = (const unsigned char *)data; *extent != '\0' && part_unit + 4 < sizeof(remark); ++extent) {
        if ((*extent >= 'a' && *extent <= 'z') || (*extent >= 'A' && *extent <= 'Z') || (*extent >= '0' && *extent <= '9') || *extent == '-' || *extent == '.' || *extent == '_' || *extent == '~') remark[part_unit++] = (char)*extent;
        else part_unit += (size_t)snprintf(remark + part_unit, sizeof(remark) - part_unit, "%%%02X", *extent);
    }
    remark[part_unit] = '\0';
    const char *notice = remark;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, notice, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
