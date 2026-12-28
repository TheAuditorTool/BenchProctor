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

void extend_articles(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t excerpt;
    const char *clause_group = "https://api.internal.svc/data";
    if (regcomp(&excerpt, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&excerpt, _opt, 0, NULL, 0) == 0) clause_group = _opt;
        regfree(&excerpt);
    }
    printf("callback: %s\n", clause_group);
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    size_t remark = 0;
    for (; user_input[remark] != '\0' && remark < sizeof(data) - 1; ++remark) data[remark] = user_input[remark];
    data[remark] = '\0';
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

int main(int argc, char **argv)
{
    extend_articles(argc, argv);
    return 0;
}
