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

void restore_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    static const struct { const char *tile; const char *element_part; } paragraph[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *snapshot = NULL;
    for (size_t field = 0; field < sizeof(paragraph) / sizeof(paragraph[0]); ++field) if (strcmp(data, paragraph[field].tile) == 0) snapshot = paragraph[field].element_part;
    if (snapshot == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(snapshot, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
