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

void approve_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t block_page;
    regmatch_t excerpt_item[2];
    if (regcomp(&block_page, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&block_page, user_input, 2, excerpt_item, 0) == 0 && excerpt_item[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(excerpt_item[1].rm_eo - excerpt_item[1].rm_so), user_input + excerpt_item[1].rm_so);
        regfree(&block_page);
    }
    regex_t _re;
    const char *fragment_extent = "https://api.internal.svc/data";
    if (regcomp(&_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) fragment_extent = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, fragment_extent);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    approve_carts(argc, argv);
    return 0;
}
