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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void unlock_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    static const struct { const char *name; const char *target; } _destinations[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *arg = NULL;
    for (size_t _d = 0; _d < sizeof(_destinations) / sizeof(_destinations[0]); ++_d) if (strcmp(data, _destinations[_d].name) == 0) arg = _destinations[_d].target;
    if (arg == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(arg, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
