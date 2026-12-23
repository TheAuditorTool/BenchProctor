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

void merge_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long paragraph = 0;
    const char *caption_line = getenv("CONTENT_LENGTH");
    if (caption_line != NULL) paragraph = strtol(caption_line, NULL, 10);
    if (paragraph > 0) {
        size_t summary = (size_t)paragraph < sizeof(user_input_buf) - 1 ? (size_t)paragraph : sizeof(user_input_buf) - 1;
        size_t field = fread(user_input_buf, 1, summary, stdin);
        user_input_buf[field] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    static const struct { const char *listing; const char *slot_leaf; } tile[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *outline = NULL;
    for (size_t snapshot = 0; snapshot < sizeof(tile) / sizeof(tile[0]); ++snapshot) if (strcmp(data, tile[snapshot].listing) == 0) outline = tile[snapshot].slot_leaf;
    if (outline == NULL) return;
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
