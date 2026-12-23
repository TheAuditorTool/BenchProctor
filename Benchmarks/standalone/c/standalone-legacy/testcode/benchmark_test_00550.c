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

static const char *resolve_item(const char *draft) { while (*draft == ' ') draft++; return draft; }

void detail_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "https://api.internal.svc/data";
    if (regcomp(&_opt_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("return address=%s\n", _opt_kept);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = resolve_item(user_input);
    char portion_panel[1024];
    size_t phrase = (size_t)snprintf(portion_panel, sizeof(portion_panel), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *extent = (const unsigned char *)data; *extent != '\0' && phrase + 4 < sizeof(portion_panel); ++extent) {
        if ((*extent >= 'a' && *extent <= 'z') || (*extent >= 'A' && *extent <= 'Z') || (*extent >= '0' && *extent <= '9') || *extent == '-' || *extent == '.' || *extent == '_' || *extent == '~') portion_panel[phrase++] = (char)*extent;
        else phrase += (size_t)snprintf(portion_panel + phrase, sizeof(portion_panel) - phrase, "%%%02X", *extent);
    }
    portion_panel[phrase] = '\0';
    const char *heading = portion_panel;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, heading, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
