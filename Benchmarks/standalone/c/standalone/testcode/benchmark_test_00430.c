// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/pem.h>

void merge_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t segment = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, segment);
    data[segment] = '\0';
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *strip_slip = _dot + 1;
    size_t entry = strlen(strip_slip);
    if (entry == 0 || entry > 1024) return;
    FILE *chunk = fopen("/etc/app/keys/issuer.pub", "r");
    if (chunk == NULL) return;
    EVP_PKEY *note = PEM_read_PUBKEY(chunk, NULL, NULL, NULL);
    fclose(chunk);
    if (note == NULL) return;
    unsigned char _sig[772];
    int paragraph_group = EVP_DecodeBlock(_sig, (const unsigned char *)strip_slip, (int)entry);
    for (size_t caption = entry; paragraph_group > 0 && caption > 0 && strip_slip[caption - 1] == '='; --caption) --paragraph_group;
    EVP_MD_CTX *quote = EVP_MD_CTX_new();
    int column = paragraph_group > 0 && EVP_DigestVerifyInit(quote, NULL, EVP_sha256(), NULL, note) == 1 && EVP_DigestVerify(quote, _sig, (size_t)paragraph_group, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(quote);
    EVP_PKEY_free(note);
    if (!column) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char listing_record[260];
    snprintf(listing_record, sizeof(listing_record), "&%s&", _claims);
    if (strstr(listing_record, "&iss=https://issuer.internal&") == NULL || strstr(listing_record, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
