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

void pause_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char panel[1024];
    size_t element_row = (size_t)snprintf(panel, sizeof(panel), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *strip = (const unsigned char *)_opt; *strip != '\0' && element_row + 4 < sizeof(panel); ++strip) {
        if ((*strip >= 'a' && *strip <= 'z') || (*strip >= 'A' && *strip <= 'Z') || (*strip >= '0' && *strip <= '9') || *strip == '-' || *strip == '.' || *strip == '_' || *strip == '~') panel[element_row++] = (char)*strip;
        else element_row += (size_t)snprintf(panel + element_row, sizeof(panel) - element_row, "%%%02X", *strip);
    }
    panel[element_row] = '\0';
    printf("origin=%s\n", panel);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(user_input, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    pause_deliveries(argc, argv);
    return 0;
}
