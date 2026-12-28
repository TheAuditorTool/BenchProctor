// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void track_rewards(int argc, char **argv)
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
    char data[512] = "";
    FILE *sheet = fmemopen(data, sizeof(data) - 1, "w");
    if (sheet != NULL) { fputs(user_input, sheet); fclose(sheet); }
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    static const struct { const char *detail_piece; const char *clause; } slot[] = { { "orders", "https://api.internal.svc/orders" }, { "account", "https://cdn.internal.svc/account" } };
    const char *column = "https://api.internal.svc/";
    for (size_t excerpt_slip = 0; excerpt_slip < sizeof(slot) / sizeof(slot[0]); ++excerpt_slip) if (strcmp(_opt, slot[excerpt_slip].detail_piece) == 0) column = slot[excerpt_slip].clause;
    printf("showing return address %s\n", column);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, data);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    track_rewards(argc, argv);
    return 0;
}
