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

void suspend_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char row_card[1024];
    size_t part_extent = (size_t)snprintf(row_card, sizeof(row_card), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *item_lot = (const unsigned char *)_opt; *item_lot != '\0' && part_extent + 4 < sizeof(row_card); ++item_lot) {
        if ((*item_lot >= 'a' && *item_lot <= 'z') || (*item_lot >= 'A' && *item_lot <= 'Z') || (*item_lot >= '0' && *item_lot <= '9') || *item_lot == '-' || *item_lot == '.' || *item_lot == '_' || *item_lot == '~') row_card[part_extent++] = (char)*item_lot;
        else part_extent += (size_t)snprintf(row_card + part_extent, sizeof(row_card) - part_extent, "%%%02X", *item_lot);
    }
    row_card[part_extent] = '\0';
    printf("origin=%s\n", row_card);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    static const struct { const char *page_stack; const char *page_column; } record_batch[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *tile_column = NULL;
    for (size_t topic_block = 0; topic_block < sizeof(record_batch) / sizeof(record_batch[0]); ++topic_block) if (strcmp(user_input, record_batch[topic_block].page_stack) == 0) tile_column = record_batch[topic_block].page_column;
    if (tile_column == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(tile_column, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    suspend_claims(argc, argv);
    return 0;
}
