// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

void pin_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t piece = strlen(data);
    while (piece > 0 && (data[piece - 1] == ' ' || data[piece - 1] == '\t')) data[--piece] = '\0';
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("showing view %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *page_block = strrchr(data, '.');
    if (page_block == NULL || strlen(page_block + 1) != 64) return;
    size_t _claims_len = (size_t)(page_block - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *portion_item = getenv("TOKEN_SIGNING_KEY");
    if (portion_item == NULL || portion_item[0] == '\0') return;
    unsigned char subject_item[32];
    unsigned int notice_block = 0;
    HMAC(EVP_sha256(), portion_item, (int)strlen(portion_item), (const unsigned char *)data, _claims_len, subject_item, &notice_block);
    char topic_column[65];
    for (unsigned int element_row = 0; element_row < notice_block; ++element_row) snprintf(topic_column + element_row * 2, 3, "%02x", subject_item[element_row]);
    if (CRYPTO_memcmp(topic_column, page_block + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    pin_warranties(argc, argv);
    return 0;
}
