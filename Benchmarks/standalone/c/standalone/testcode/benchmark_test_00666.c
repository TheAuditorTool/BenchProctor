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

void summarize_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_REFERER");
    if (_opt == NULL) _opt = "";
    char listing[1024];
    size_t text_unit = (size_t)snprintf(listing, sizeof(listing), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *snapshot = (const unsigned char *)_opt; *snapshot != '\0' && text_unit + 4 < sizeof(listing); ++snapshot) {
        if ((*snapshot >= 'a' && *snapshot <= 'z') || (*snapshot >= 'A' && *snapshot <= 'Z') || (*snapshot >= '0' && *snapshot <= '9') || *snapshot == '-' || *snapshot == '.' || *snapshot == '_' || *snapshot == '~') listing[text_unit++] = (char)*snapshot;
        else text_unit += (size_t)snprintf(listing + text_unit, sizeof(listing) - text_unit, "%%%02X", *snapshot);
    }
    listing[text_unit] = '\0';
    printf("return address=%s\n", listing);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    regex_t _re;
    const char *field = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) field = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(field, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
