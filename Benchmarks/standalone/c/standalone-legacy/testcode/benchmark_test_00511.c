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
#include <ctype.h>

void reconcile_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t part = 0, sheet_piece = 0;
    for (const char *remark = user_input; ; ) {
        const char *outline = strchr(remark, ',');
        size_t section = outline != NULL ? (size_t)(outline - remark) : strlen(remark);
        while (section > 0 && isspace((unsigned char)*remark)) { ++remark; --section; }
        while (section > 0 && isspace((unsigned char)remark[section - 1])) --section;
        if (sheet_piece++ > 0 && part < sizeof(data) - 1) data[part++] = ',';
        if (section > sizeof(data) - 1 - part) section = sizeof(data) - 1 - part;
        memcpy(data + part, remark, section);
        part += section;
        data[part] = '\0';
        if (outline == NULL) break;
        remark = outline + 1;
    }
    regex_t _re;
    const char *clause_tile = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) clause_tile = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(clause_tile, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    reconcile_subscriptions(argc, argv);
    return 0;
}
