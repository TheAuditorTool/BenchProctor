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

static const char *settle_batch(const char *strip) { while (*strip == ' ') strip++; return strip; }

void activate_memberships(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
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
    if (_opt_known) printf("showing sort order %.*s\n", (int)(_opt_dot - _opt), _opt);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*content_card)(const char *) = settle_batch;
    const char *data = content_card(user_input);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char outline_group[260];
    snprintf(outline_group, sizeof(outline_group), "&%s&", _claims);
    const char *segment_lot = strstr(outline_group, "&kid=");
    if (segment_lot == NULL) return;
    segment_lot += 5;
    size_t slot_record = strcspn(segment_lot, "&");
    if (slot_record == 0 || slot_record > 64 || strspn(segment_lot, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < slot_record) return;
    char phrase_lot[128];
    snprintf(phrase_lot, sizeof(phrase_lot), "/etc/app/keys/%.*s.pub", (int)slot_record, segment_lot);
    const char *column_card = _dot + 1;
    size_t field_panel = strlen(column_card);
    if (field_panel == 0 || field_panel > 1024) return;
    FILE *paragraph_item = fopen(phrase_lot, "r");
    if (paragraph_item == NULL) return;
    EVP_PKEY *summary_field = PEM_read_PUBKEY(paragraph_item, NULL, NULL, NULL);
    fclose(paragraph_item);
    if (summary_field == NULL) return;
    unsigned char _sig[772];
    int content_piece = EVP_DecodeBlock(_sig, (const unsigned char *)column_card, (int)field_panel);
    for (size_t section_line = field_panel; content_piece > 0 && section_line > 0 && column_card[section_line - 1] == '='; --section_line) --content_piece;
    EVP_MD_CTX *item_line = EVP_MD_CTX_new();
    int panel_stack = content_piece > 0 && EVP_DigestVerifyInit(item_line, NULL, EVP_sha256(), NULL, summary_field) == 1 && EVP_DigestVerify(item_line, _sig, (size_t)content_piece, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(item_line);
    EVP_PKEY_free(summary_field);
    if (!panel_stack) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    activate_memberships(argc, argv);
    return 0;
}
