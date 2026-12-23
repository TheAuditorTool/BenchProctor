// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/socket.h>
#include <netdb.h>
#include <regex.h>

void archive_articles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *heading = fmemopen(data, sizeof(data) - 1, "w");
    if (heading != NULL) { fputs(user_input, heading); fclose(heading); }
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "https://api.internal.svc/data";
    if (regcomp(&_opt_re, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("return address: %s\n", _opt_kept);
    static const struct { const char *text_record; const char *phrase; } draft[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *sheet = NULL;
    for (size_t segment_batch = 0; segment_batch < sizeof(draft) / sizeof(draft[0]); ++segment_batch) if (strcmp(data, draft[segment_batch].text_record) == 0) sheet = draft[segment_batch].phrase;
    if (sheet == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(sheet, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
