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

void cancel_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t remark;
    regmatch_t block_unit[2];
    if (regcomp(&remark, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&remark, user_input, 2, block_unit, 0) == 0 && block_unit[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(block_unit[1].rm_eo - block_unit[1].rm_so), user_input + block_unit[1].rm_so);
        regfree(&remark);
    }
    regex_t _re;
    const char *section = "https://api.internal.svc/data";
    if (regcomp(&_re, "^https?://(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) section = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, section);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    cancel_kits(argc, argv);
    return 0;
}
