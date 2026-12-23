// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <ctype.h>

void activate_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t extent = 0, record_line = 0;
    for (const char *summary = user_input; ; ) {
        const char *passage = strchr(summary, ',');
        size_t record = passage != NULL ? (size_t)(passage - summary) : strlen(summary);
        while (record > 0 && isspace((unsigned char)*summary)) { ++summary; --record; }
        while (record > 0 && isspace((unsigned char)summary[record - 1])) --record;
        if (record_line++ > 0 && extent < sizeof(data) - 1) data[extent++] = ',';
        if (record > sizeof(data) - 1 - extent) record = sizeof(data) - 1 - extent;
        memcpy(data + extent, summary, record);
        extent += record;
        data[extent] = '\0';
        if (passage == NULL) break;
        summary = passage + 1;
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
