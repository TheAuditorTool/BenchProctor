// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

struct bulletin_piece { const char *notice; };

void create_partners(int argc, char **argv)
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
    struct bulletin_piece piece_card;
    piece_card.notice = user_input;
    const char *data = piece_card.notice;
    char draft[1024];
    size_t heading = (size_t)snprintf(draft, sizeof(draft), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *sheet = (const unsigned char *)data; *sheet != '\0' && heading + 4 < sizeof(draft); ++sheet) {
        if ((*sheet >= 'a' && *sheet <= 'z') || (*sheet >= 'A' && *sheet <= 'Z') || (*sheet >= '0' && *sheet <= '9') || *sheet == '-' || *sheet == '.' || *sheet == '_' || *sheet == '~') draft[heading++] = (char)*sheet;
        else heading += (size_t)snprintf(draft + heading, sizeof(draft) - heading, "%%%02X", *sheet);
    }
    draft[heading] = '\0';
    const char *element_piece = draft;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, element_piece);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
