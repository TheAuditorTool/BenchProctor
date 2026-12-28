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

void activate_products(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *row = fmemopen(data, sizeof(data) - 1, "w");
    if (row != NULL) { fputs(user_input, row); fclose(row); }
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const struct { const char *chunk_piece; const char *remark; } _opt_places[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *_opt_place = "https://api.internal.svc/";
    for (size_t _opt_i = 0; _opt_i < sizeof(_opt_places) / sizeof(_opt_places[0]); ++_opt_i) if (strcmp(_opt, _opt_places[_opt_i].chunk_piece) == 0) _opt_place = _opt_places[_opt_i].remark;
    printf("mirror=%s\n", _opt_place);
    regex_t _re;
    const char *section = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) section = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(section, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    activate_products(argc, argv);
    return 0;
}
