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

void resume_stores(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*note_group)(const char *) = c_passthrough;
    const char *data = note_group(user_input);
    static const struct { const char *quote_piece; const char *phrase_part; } quote_lot[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *tile_record = NULL;
    for (size_t listing_page = 0; listing_page < sizeof(quote_lot) / sizeof(quote_lot[0]); ++listing_page) if (strcmp(data, quote_lot[listing_page].quote_piece) == 0) tile_record = quote_lot[listing_page].phrase_part;
    if (tile_record == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(tile_record, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    resume_stores(argc, argv);
    return 0;
}
