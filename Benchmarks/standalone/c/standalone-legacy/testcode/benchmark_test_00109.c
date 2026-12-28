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
#include <pthread.h>

void list_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t remark;
    if (pthread_key_create(&remark, NULL) == 0) {
        if (pthread_setspecific(remark, user_input) == 0) data = (const char *)pthread_getspecific(remark);
        pthread_key_delete(remark);
    }
    static const struct { const char *field_batch; const char *part; } phrase_item[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *content_sheet = NULL;
    for (size_t extent_group = 0; extent_group < sizeof(phrase_item) / sizeof(phrase_item[0]); ++extent_group) if (strcmp(data, phrase_item[extent_group].field_batch) == 0) content_sheet = phrase_item[extent_group].part;
    if (content_sheet == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(content_sheet, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    list_wishlists(argc, argv);
    return 0;
}
