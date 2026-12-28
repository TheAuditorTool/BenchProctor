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

void split_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *passage = _dot + 1;
    size_t card_field = strlen(passage);
    if (card_field == 0 || card_field > 1024) return;
    FILE *title_slip = fopen("/etc/app/keys/issuer.pub", "r");
    if (title_slip == NULL) return;
    EVP_PKEY *part_block = PEM_read_PUBKEY(title_slip, NULL, NULL, NULL);
    fclose(title_slip);
    if (part_block == NULL) return;
    unsigned char _sig[772];
    int memo_page = EVP_DecodeBlock(_sig, (const unsigned char *)passage, (int)card_field);
    for (size_t title_part = card_field; memo_page > 0 && title_part > 0 && passage[title_part - 1] == '='; --title_part) --memo_page;
    EVP_MD_CTX *listing_strip = EVP_MD_CTX_new();
    int content_entry = memo_page > 0 && EVP_DigestVerifyInit(listing_strip, NULL, EVP_sha256(), NULL, part_block) == 1 && EVP_DigestVerify(listing_strip, _sig, (size_t)memo_page, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(listing_strip);
    EVP_PKEY_free(part_block);
    if (!content_entry) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    split_trips(argc, argv);
    return 0;
}
