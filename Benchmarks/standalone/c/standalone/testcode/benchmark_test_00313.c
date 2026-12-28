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
#include <pthread.h>

void extend_lots(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t sheet;
    if (pthread_key_create(&sheet, NULL) == 0) {
        if (pthread_setspecific(sheet, user_input) == 0) data = (const char *)pthread_getspecific(sheet);
        pthread_key_delete(sheet);
    }
    regex_t _re;
    const char *block_extent = "https://api.internal.svc/data";
    if (regcomp(&_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) block_extent = data;
        regfree(&_re);
    }
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, block_extent);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    extend_lots(argc, argv);
    return 0;
}
