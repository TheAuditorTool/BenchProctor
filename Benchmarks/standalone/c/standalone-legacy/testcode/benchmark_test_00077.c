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

void archive_locations(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const struct { const char *outline; const char *notice_sheet; } _opt_places[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *_opt_place = "https://api.internal.svc/";
    for (size_t _opt_i = 0; _opt_i < sizeof(_opt_places) / sizeof(_opt_places[0]); ++_opt_i) if (strcmp(_opt, _opt_places[_opt_i].outline) == 0) _opt_place = _opt_places[_opt_i].notice_sheet;
    printf("callback=%s\n", _opt_place);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    static const struct { const char *outline; const char *notice_sheet; } excerpt[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *passage_column = NULL;
    for (size_t draft_unit = 0; draft_unit < sizeof(excerpt) / sizeof(excerpt[0]); ++draft_unit) if (strcmp(data, excerpt[draft_unit].outline) == 0) passage_column = excerpt[draft_unit].notice_sheet;
    if (passage_column == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(passage_column, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    archive_locations(argc, argv);
    return 0;
}
