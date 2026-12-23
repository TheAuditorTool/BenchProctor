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

void show_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long record = 0;
    const char *record_piece = getenv("CONTENT_LENGTH");
    if (record_piece != NULL) record = strtol(record_piece, NULL, 10);
    if (record > 0) {
        size_t field = (size_t)record < sizeof(user_input_buf) - 1 ? (size_t)record : sizeof(user_input_buf) - 1;
        size_t passage = fread(user_input_buf, 1, field, stdin);
        user_input_buf[passage] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t panel = 0;
    for (; user_input[panel] != '\0' && panel < sizeof(data) - 1; ++panel) data[panel] = user_input[panel];
    data[panel] = '\0';
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_keys[] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int _opt_known = 0;
    for (size_t _opt_k = 0; _opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_k < 2; ++_opt_k) {
        const char *_opt_key = _opt_keys[_opt_k];
        if (_opt_key == NULL || _opt_key[0] == '\0') continue;
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) _opt_known = 1;
    }
    if (_opt_known) printf("format=%.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *sentence_block[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int listing = 0;
    for (int extent = 0; extent < 2; ++extent) {
        if (sentence_block[extent] == NULL || sentence_block[extent][0] == '\0') continue;
        unsigned char summary[32];
        unsigned int chunk_group = 0;
        HMAC(EVP_sha256(), sentence_block[extent], (int)strlen(sentence_block[extent]), (const unsigned char *)data, _claims_len, summary, &chunk_group);
        char part_page[65];
        for (unsigned int remark_group = 0; remark_group < chunk_group; ++remark_group) snprintf(part_page + remark_group * 2, 3, "%02x", summary[remark_group]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(part_page, _sig + 1, 64) == 0) listing = 1;
    }
    if (!listing) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
