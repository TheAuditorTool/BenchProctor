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

void duplicate_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    static const struct { const char *heading; const char *subject_panel; } notice[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *draft = "https://api.internal.svc/";
    for (size_t sheet = 0; sheet < sizeof(notice) / sizeof(notice[0]); ++sheet) if (strcmp(_opt, notice[sheet].heading) == 0) draft = notice[sheet].subject_panel;
    printf("showing origin %s\n", draft);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t heading_sheet;
    regmatch_t phrase[2];
    if (regcomp(&heading_sheet, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&heading_sheet, user_input, 2, phrase, 0) == 0 && phrase[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(phrase[1].rm_eo - phrase[1].rm_so), user_input + phrase[1].rm_so);
        regfree(&heading_sheet);
    }
    regex_t _re;
    const char *remark = "https://api.internal.svc/data";
    if (regcomp(&_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) remark = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, remark);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
