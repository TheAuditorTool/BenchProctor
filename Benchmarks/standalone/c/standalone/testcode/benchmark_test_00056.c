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

void cancel_portfolios(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t outline;
    regmatch_t remark_lot[2];
    if (regcomp(&outline, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&outline, user_input, 2, remark_lot, 0) == 0 && remark_lot[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(remark_lot[1].rm_eo - remark_lot[1].rm_so), user_input + remark_lot[1].rm_so);
        regfree(&outline);
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t tile;
    const char *field = "https://api.internal.svc/data";
    if (regcomp(&tile, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&tile, _opt, 0, NULL, 0) == 0) field = _opt;
        regfree(&tile);
    }
    printf("showing callback %s\n", field);
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(data, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
