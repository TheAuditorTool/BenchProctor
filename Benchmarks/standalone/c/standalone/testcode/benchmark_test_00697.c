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
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void prioritize_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("listing=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *fragment = _dot + 1;
    size_t entry_extent = strlen(fragment);
    if (entry_extent == 0 || entry_extent > 1024) return;
    FILE *subject = fopen("/etc/app/keys/issuer.pub", "r");
    if (subject == NULL) return;
    EVP_PKEY *content_leaf = PEM_read_PUBKEY(subject, NULL, NULL, NULL);
    fclose(subject);
    if (content_leaf == NULL) return;
    unsigned char slot_unit[772];
    int summary_stack = EVP_DecodeBlock(slot_unit, (const unsigned char *)fragment, (int)entry_extent);
    for (size_t topic_lot = entry_extent; summary_stack > 0 && topic_lot > 0 && fragment[topic_lot - 1] == '='; --topic_lot) --summary_stack;
    EVP_MD_CTX *posting_slip = EVP_MD_CTX_new();
    int content_slip = summary_stack > 0 && EVP_DigestVerifyInit(posting_slip, NULL, EVP_sha256(), NULL, content_leaf) == 1 && EVP_DigestVerify(posting_slip, slot_unit, (size_t)summary_stack, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(posting_slip);
    EVP_PKEY_free(content_leaf);
    if (!content_slip) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char part_extent[260];
    snprintf(part_extent, sizeof(part_extent), "&%s&", _claims);
    if (strstr(part_extent, "&iss=https://issuer.internal&") == NULL || strstr(part_extent, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    prioritize_proposals(argc, argv);
    return 0;
}
