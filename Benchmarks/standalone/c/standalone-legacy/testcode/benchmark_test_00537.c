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

void pause_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t heading;
    regmatch_t note_page[2];
    if (regcomp(&heading, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&heading, user_input, 2, note_page, 0) == 0 && note_page[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(note_page[1].rm_eo - note_page[1].rm_so), user_input + note_page[1].rm_so);
        regfree(&heading);
    }
    static const struct { const char *remark; const char *draft; } notice[] = { { "metrics", "api.internal.svc" }, { "cache", "cdn.internal.svc" } };
    const char *title_block = NULL;
    for (size_t phrase = 0; phrase < sizeof(notice) / sizeof(notice[0]); ++phrase) if (strcmp(data, notice[phrase].remark) == 0) title_block = notice[phrase].draft;
    if (title_block == NULL) return;
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo(title_block, "80", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        if (_sock >= 0) { connect(_sock, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
