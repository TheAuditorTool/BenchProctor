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

void suspend_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t strip;
    regmatch_t page_unit[2];
    if (regcomp(&strip, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&strip, user_input, 2, page_unit, 0) == 0 && page_unit[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(page_unit[1].rm_eo - page_unit[1].rm_so), user_input + page_unit[1].rm_so);
        regfree(&strip);
    }
    static const struct { const char *panel; const char *element_part; } segment_line[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *phrase_entry = NULL;
    for (size_t sample_stack = 0; sample_stack < sizeof(segment_line) / sizeof(segment_line[0]); ++sample_stack) if (strcmp(data, segment_line[sample_stack].panel) == 0) phrase_entry = segment_line[sample_stack].element_part;
    if (phrase_entry == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(phrase_entry, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    suspend_tenants(argc, argv);
    return 0;
}
