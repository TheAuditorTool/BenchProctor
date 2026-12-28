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

void archive_fulfillments(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("showing region %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t strip = strlen(data);
    while (strip > 0 && (data[strip - 1] == ' ' || data[strip - 1] == '\t')) data[--strip] = '\0';
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char sample_field[260];
    snprintf(sample_field, sizeof(sample_field), "&%s&", _claims);
    const char *record_entry = strstr(sample_field, "&kid=");
    if (record_entry == NULL) return;
    record_entry += 5;
    size_t excerpt_card = strcspn(record_entry, "&");
    if (excerpt_card == 0 || excerpt_card > 64 || strspn(record_entry, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < excerpt_card) return;
    char sentence_row[128];
    snprintf(sentence_row, sizeof(sentence_row), "/etc/app/keys/%.*s.pub", (int)excerpt_card, record_entry);
    const char *block_batch = _dot + 1;
    size_t element_unit = strlen(block_batch);
    if (element_unit == 0 || element_unit > 1024) return;
    FILE *cell_panel = fopen(sentence_row, "r");
    if (cell_panel == NULL) return;
    EVP_PKEY *section_group = PEM_read_PUBKEY(cell_panel, NULL, NULL, NULL);
    fclose(cell_panel);
    if (section_group == NULL) return;
    unsigned char _sig[772];
    int piece_line = EVP_DecodeBlock(_sig, (const unsigned char *)block_batch, (int)element_unit);
    for (size_t piece_row = element_unit; piece_line > 0 && piece_row > 0 && block_batch[piece_row - 1] == '='; --piece_row) --piece_line;
    EVP_MD_CTX *element_item = EVP_MD_CTX_new();
    int extent_row = piece_line > 0 && EVP_DigestVerifyInit(element_item, NULL, EVP_sha256(), NULL, section_group) == 1 && EVP_DigestVerify(element_item, _sig, (size_t)piece_line, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(element_item);
    EVP_PKEY_free(section_group);
    if (!extent_row) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    archive_fulfillments(argc, argv);
    return 0;
}
