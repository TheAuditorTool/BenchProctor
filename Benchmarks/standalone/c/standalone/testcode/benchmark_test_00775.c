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

void batch_plans(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t tile;
    regmatch_t outline_stack[2];
    if (regcomp(&tile, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&tile, user_input, 2, outline_stack, 0) == 0 && outline_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(outline_stack[1].rm_eo - outline_stack[1].rm_so), user_input + outline_stack[1].rm_so);
        regfree(&tile);
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t paragraph;
    const char *summary = "https://api.internal.svc/data";
    if (regcomp(&paragraph, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&paragraph, _opt, 0, NULL, 0) == 0) summary = _opt;
        regfree(&paragraph);
    }
    printf("showing callback %s\n", summary);
    regex_t _re;
    const char *outline = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) outline = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(outline, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
