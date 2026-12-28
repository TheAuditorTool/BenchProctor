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

void publish_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t title = 0, record_entry = 0;
    for (const char *row_item = user_input; ; ) {
        const char *remark_field = strchr(row_item, ',');
        size_t excerpt_strip = remark_field != NULL ? (size_t)(remark_field - row_item) : strlen(row_item);
        while (excerpt_strip > 0 && isspace((unsigned char)*row_item)) { ++row_item; --excerpt_strip; }
        while (excerpt_strip > 0 && isspace((unsigned char)row_item[excerpt_strip - 1])) --excerpt_strip;
        if (record_entry++ > 0 && title < sizeof(data) - 1) data[title++] = ',';
        if (excerpt_strip > sizeof(data) - 1 - title) excerpt_strip = sizeof(data) - 1 - title;
        memcpy(data + title, row_item, excerpt_strip);
        title += excerpt_strip;
        data[title] = '\0';
        if (remark_field == NULL) break;
        row_item = remark_field + 1;
    }
    regex_t _re;
    const char *remark_sheet = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) remark_sheet = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(remark_sheet, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    publish_installments(argc, argv);
    return 0;
}
