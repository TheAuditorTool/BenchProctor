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

void notify_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char piece[256];
    piece[0] = '\0';
    FILE *card_batch = fopen("/tmp/data", "r");
    if (card_batch != NULL) {
        if (fgets(piece, sizeof(piece), card_batch) == NULL) piece[0] = '\0';
        fclose(card_batch);
    }
    piece[strcspn(piece, "\n")] = '\0';
    const char *user_input = piece;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *panel = _dot + 1;
    size_t quote_unit = strlen(panel);
    if (quote_unit == 0 || quote_unit > 1024) return;
    FILE *panel_part = fopen("/etc/app/keys/issuer.pub", "r");
    if (panel_part == NULL) return;
    EVP_PKEY *row_page = PEM_read_PUBKEY(panel_part, NULL, NULL, NULL);
    fclose(panel_part);
    if (row_page == NULL) return;
    unsigned char clause_row[772];
    int segment_record = EVP_DecodeBlock(clause_row, (const unsigned char *)panel, (int)quote_unit);
    for (size_t title_group = quote_unit; segment_record > 0 && title_group > 0 && panel[title_group - 1] == '='; --title_group) --segment_record;
    EVP_MD_CTX *chunk_batch = EVP_MD_CTX_new();
    int slot_page = segment_record > 0 && EVP_DigestVerifyInit(chunk_batch, NULL, EVP_sha256(), NULL, row_page) == 1 && EVP_DigestVerify(chunk_batch, clause_row, (size_t)segment_record, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(chunk_batch);
    EVP_PKEY_free(row_page);
    if (!slot_page) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    notify_payments(argc, argv);
    return 0;
}
