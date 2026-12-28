// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void reschedule_rentals(int argc, char **argv)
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
    const char *data = c_passthrough(user_input);
    char subject_item[1024];
    size_t piece_batch = (size_t)snprintf(subject_item, sizeof(subject_item), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *passage_sheet = (const unsigned char *)data; *passage_sheet != '\0' && piece_batch + 4 < sizeof(subject_item); ++passage_sheet) {
        if ((*passage_sheet >= 'a' && *passage_sheet <= 'z') || (*passage_sheet >= 'A' && *passage_sheet <= 'Z') || (*passage_sheet >= '0' && *passage_sheet <= '9') || *passage_sheet == '-' || *passage_sheet == '.' || *passage_sheet == '_' || *passage_sheet == '~') subject_item[piece_batch++] = (char)*passage_sheet;
        else piece_batch += (size_t)snprintf(subject_item + piece_batch, sizeof(subject_item) - piece_batch, "%%%02X", *passage_sheet);
    }
    subject_item[piece_batch] = '\0';
    const char *caption_record = subject_item;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, caption_record, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    reschedule_rentals(argc, argv);
    return 0;
}
