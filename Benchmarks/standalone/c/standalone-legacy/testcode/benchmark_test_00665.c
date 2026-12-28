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

void reopen_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long row = 0;
    const char *title_part = getenv("CONTENT_LENGTH");
    if (title_part != NULL) row = strtol(title_part, NULL, 10);
    if (row > 0) {
        size_t part = (size_t)row < sizeof(user_input_buf) - 1 ? (size_t)row : sizeof(user_input_buf) - 1;
        size_t section = fread(user_input_buf, 1, part, stdin);
        user_input_buf[section] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[4097];
    size_t remark = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, remark);
    data[remark] = '\0';
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char slot_card[1024];
    size_t segment_tile = (size_t)snprintf(slot_card, sizeof(slot_card), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *field_batch = (const unsigned char *)_opt; *field_batch != '\0' && segment_tile + 4 < sizeof(slot_card); ++field_batch) {
        if ((*field_batch >= 'a' && *field_batch <= 'z') || (*field_batch >= 'A' && *field_batch <= 'Z') || (*field_batch >= '0' && *field_batch <= '9') || *field_batch == '-' || *field_batch == '.' || *field_batch == '_' || *field_batch == '~') slot_card[segment_tile++] = (char)*field_batch;
        else segment_tile += (size_t)snprintf(slot_card + segment_tile, sizeof(slot_card) - segment_tile, "%%%02X", *field_batch);
    }
    slot_card[segment_tile] = '\0';
    printf("showing origin %s\n", slot_card);
    static const struct { const char *title_block; const char *sheet_page; } excerpt_record[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *outline_extent = NULL;
    for (size_t field_page = 0; field_page < sizeof(excerpt_record) / sizeof(excerpt_record[0]); ++field_page) if (strcmp(data, excerpt_record[field_page].title_block) == 0) outline_extent = excerpt_record[field_page].sheet_page;
    if (outline_extent == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(outline_extent, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    reopen_dispatches(argc, argv);
    return 0;
}
