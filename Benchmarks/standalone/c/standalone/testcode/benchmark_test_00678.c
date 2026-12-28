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

static const char *lay_part(const char *piece) { while (*piece == ' ') piece++; return piece; }

void settle_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = lay_part(user_input);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *sample_stack = _dot + 1;
    size_t panel = strlen(sample_stack);
    if (panel == 0 || panel > 1024) return;
    FILE *subject = fopen("/etc/app/keys/issuer.pub", "r");
    if (subject == NULL) return;
    EVP_PKEY *draft_card = PEM_read_PUBKEY(subject, NULL, NULL, NULL);
    fclose(subject);
    if (draft_card == NULL) return;
    unsigned char subject_group[772];
    int strip_leaf = EVP_DecodeBlock(subject_group, (const unsigned char *)sample_stack, (int)panel);
    for (size_t posting_strip = panel; strip_leaf > 0 && posting_strip > 0 && sample_stack[posting_strip - 1] == '='; --posting_strip) --strip_leaf;
    EVP_MD_CTX *element_record = EVP_MD_CTX_new();
    int clause_block = strip_leaf > 0 && EVP_DigestVerifyInit(element_record, NULL, EVP_sha256(), NULL, draft_card) == 1 && EVP_DigestVerify(element_record, subject_group, (size_t)strip_leaf, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(element_record);
    EVP_PKEY_free(draft_card);
    if (!clause_block) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    settle_guests(argc, argv);
    return 0;
}
