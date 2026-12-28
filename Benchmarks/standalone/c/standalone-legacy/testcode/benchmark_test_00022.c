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

void restore_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long section = 0;
    const char *note_lot = getenv("CONTENT_LENGTH");
    if (note_lot != NULL) section = strtol(note_lot, NULL, 10);
    if (section > 0) {
        size_t outline = (size_t)section < sizeof(user_input_buf) - 1 ? (size_t)section : sizeof(user_input_buf) - 1;
        size_t row = fread(user_input_buf, 1, outline, stdin);
        user_input_buf[row] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[4097];
    size_t title = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, title);
    data[title] = '\0';
    const char *_opt = getenv("HTTP_ORIGIN");
    if (_opt == NULL) _opt = "";
    char record_strip[1024];
    size_t part = (size_t)snprintf(record_strip, sizeof(record_strip), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *remark = (const unsigned char *)_opt; *remark != '\0' && part + 4 < sizeof(record_strip); ++remark) {
        if ((*remark >= 'a' && *remark <= 'z') || (*remark >= 'A' && *remark <= 'Z') || (*remark >= '0' && *remark <= '9') || *remark == '-' || *remark == '.' || *remark == '_' || *remark == '~') record_strip[part++] = (char)*remark;
        else part += (size_t)snprintf(record_strip + part, sizeof(record_strip) - part, "%%%02X", *remark);
    }
    record_strip[part] = '\0';
    printf("showing origin %s\n", record_strip);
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

int main(int argc, char **argv)
{
    restore_channels(argc, argv);
    return 0;
}
