// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reschedule_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    char quote[256];
    quote[0] = '\0';
    FILE *slot_piece = fopen("/tmp/data", "r");
    if (slot_piece != NULL) {
        if (fgets(quote, sizeof(quote), slot_piece) == NULL) quote[0] = '\0';
        fclose(slot_piece);
    }
    quote[strcspn(quote, "\n")] = '\0';
    const char *user_input = quote;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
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

int main(int argc, char **argv)
{
    reschedule_grants(argc, argv);
    return 0;
}
