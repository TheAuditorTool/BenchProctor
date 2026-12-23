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

void approve_bookings(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char snapshot[1024];
    size_t row_panel = (size_t)snprintf(snapshot, sizeof(snapshot), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *tile = (const unsigned char *)_opt; *tile != '\0' && row_panel + 4 < sizeof(snapshot); ++tile) {
        if ((*tile >= 'a' && *tile <= 'z') || (*tile >= 'A' && *tile <= 'Z') || (*tile >= '0' && *tile <= '9') || *tile == '-' || *tile == '.' || *tile == '_' || *tile == '~') snapshot[row_panel++] = (char)*tile;
        else row_panel += (size_t)snprintf(snapshot + row_panel, sizeof(snapshot) - row_panel, "%%%02X", *tile);
    }
    snapshot[row_panel] = '\0';
    printf("showing callback %s\n", snapshot);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *listing = fopen("/tmp/data", "r");
    if (listing != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), listing) == NULL) user_input_buf[0] = '\0';
        fclose(listing);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *outline = data; *outline; ++outline) if (*outline == '\t') *outline = ' ';
    regex_t _re;
    const char *title_item = "api.internal.svc";
    if (regcomp(&_re, "^(api\\.internal\\.svc|cdn\\.internal\\.svc)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) title_item = data;
        regfree(&_re);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(title_item, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
