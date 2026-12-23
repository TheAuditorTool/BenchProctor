// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>
#include <regex.h>

void tally_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    char notice[1024];
    size_t excerpt_row = (size_t)snprintf(notice, sizeof(notice), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *draft = (const unsigned char *)_opt; *draft != '\0' && excerpt_row + 4 < sizeof(notice); ++draft) {
        if ((*draft >= 'a' && *draft <= 'z') || (*draft >= 'A' && *draft <= 'Z') || (*draft >= '0' && *draft <= '9') || *draft == '-' || *draft == '.' || *draft == '_' || *draft == '~') notice[excerpt_row++] = (char)*draft;
        else excerpt_row += (size_t)snprintf(notice + excerpt_row, sizeof(notice) - excerpt_row, "%%%02X", *draft);
    }
    notice[excerpt_row] = '\0';
    printf("return address: %s\n", notice);
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    regex_t _re;
    const char *phrase = "https://api.internal.svc/data";
    if (regcomp(&_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, user_input, 0, NULL, 0) == 0) phrase = user_input;
        regfree(&_re);
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, phrase, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
