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

void update_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    regex_t tile;
    const char *field_line = "https://api.internal.svc/data";
    if (regcomp(&tile, "^(https://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:443)?|http://(api\\.internal\\.svc|cdn\\.internal\\.svc)(:80)?)(/[!-Z^-~]*)?$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&tile, _opt, 0, NULL, 0) == 0) field_line = _opt;
        regfree(&tile);
    }
    printf("showing origin %s\n", field_line);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t paragraph = 0;
    for (; user_input[paragraph] != '\0' && paragraph < sizeof(data) - 1; ++paragraph) data[paragraph] = user_input[paragraph];
    data[paragraph] = '\0';
    static const struct { const char *listing; const char *summary; } piece_unit[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *snapshot = NULL;
    for (size_t outline = 0; outline < sizeof(piece_unit) / sizeof(piece_unit[0]); ++outline) if (strcmp(data, piece_unit[outline].listing) == 0) snapshot = piece_unit[outline].summary;
    if (snapshot == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(snapshot, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
