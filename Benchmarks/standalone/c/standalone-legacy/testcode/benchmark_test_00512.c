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
#include <pthread.h>

void confirm_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t part;
    if (pthread_key_create(&part, NULL) == 0) {
        if (pthread_setspecific(part, user_input) == 0) data = (const char *)pthread_getspecific(part);
        pthread_key_delete(part);
    }
    regex_t _re;
    const char *panel_stack = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) panel_stack = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(panel_stack, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    confirm_programs(argc, argv);
    return 0;
}
