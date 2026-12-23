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

void submit_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *snapshot = data; *snapshot; ++snapshot) if (*snapshot == '\t') *snapshot = ' ';
    static const struct { const char *topic_page; const char *summary; } outline[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *listing = NULL;
    for (size_t clause_piece = 0; clause_piece < sizeof(outline) / sizeof(outline[0]); ++clause_piece) if (strcmp(data, outline[clause_piece].topic_page) == 0) listing = outline[clause_piece].summary;
    if (listing == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(listing, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
