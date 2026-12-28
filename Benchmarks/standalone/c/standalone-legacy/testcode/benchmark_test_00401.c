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

void split_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t passage = 0;
    for (; user_input[passage] != '\0' && passage < sizeof(data) - 1; ++passage) data[passage] = user_input[passage];
    data[passage] = '\0';
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *column_line = _dot + 1;
    size_t clause = strlen(column_line);
    if (clause == 0 || clause > 1024) return;
    FILE *field = fopen("/etc/app/keys/issuer.pub", "r");
    if (field == NULL) return;
    EVP_PKEY *record_entry = PEM_read_PUBKEY(field, NULL, NULL, NULL);
    fclose(field);
    if (record_entry == NULL) return;
    unsigned char _sig[772];
    int column_entry = EVP_DecodeBlock(_sig, (const unsigned char *)column_line, (int)clause);
    for (size_t entry_lot = clause; column_entry > 0 && entry_lot > 0 && column_line[entry_lot - 1] == '='; --entry_lot) --column_entry;
    EVP_MD_CTX *row_extent = EVP_MD_CTX_new();
    int chunk_extent = column_entry > 0 && EVP_DigestVerifyInit(row_extent, NULL, EVP_sha256(), NULL, record_entry) == 1 && EVP_DigestVerify(row_extent, _sig, (size_t)column_entry, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(row_extent);
    EVP_PKEY_free(record_entry);
    if (!chunk_extent) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char note_batch[260];
    snprintf(note_batch, sizeof(note_batch), "&%s&", _claims);
    if (strstr(note_batch, "&iss=https://issuer.internal&") == NULL || strstr(note_batch, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    split_events(argc, argv);
    return 0;
}
