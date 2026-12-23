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

void approve_tasks(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char tile[1024];
    size_t block_strip = (size_t)snprintf(tile, sizeof(tile), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *paragraph = (const unsigned char *)_opt; *paragraph != '\0' && block_strip + 4 < sizeof(tile); ++paragraph) {
        if ((*paragraph >= 'a' && *paragraph <= 'z') || (*paragraph >= 'A' && *paragraph <= 'Z') || (*paragraph >= '0' && *paragraph <= '9') || *paragraph == '-' || *paragraph == '.' || *paragraph == '_' || *paragraph == '~') tile[block_strip++] = (char)*paragraph;
        else block_strip += (size_t)snprintf(tile + block_strip, sizeof(tile) - block_strip, "%%%02X", *paragraph);
    }
    tile[block_strip] = '\0';
    printf("showing callback %s\n", tile);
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
    for (char *snapshot = data; *snapshot; ++snapshot) if (*snapshot == '\t') *snapshot = ' ';
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    if (getaddrinfo(data, "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}
