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

void batch_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    char paragraph[1024];
    size_t quote_leaf = (size_t)snprintf(paragraph, sizeof(paragraph), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *outline = (const unsigned char *)_opt; *outline != '\0' && quote_leaf + 4 < sizeof(paragraph); ++outline) {
        if ((*outline >= 'a' && *outline <= 'z') || (*outline >= 'A' && *outline <= 'Z') || (*outline >= '0' && *outline <= '9') || *outline == '-' || *outline == '.' || *outline == '_' || *outline == '~') paragraph[quote_leaf++] = (char)*outline;
        else quote_leaf += (size_t)snprintf(paragraph + quote_leaf, sizeof(paragraph) - quote_leaf, "%%%02X", *outline);
    }
    paragraph[quote_leaf] = '\0';
    printf("return address=%s\n", paragraph);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(data, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
