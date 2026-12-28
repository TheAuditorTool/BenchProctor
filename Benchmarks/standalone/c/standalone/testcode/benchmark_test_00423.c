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
#include <ctype.h>

void rank_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t subject = 0, page_unit = 0;
    for (const char *memo = user_input; ; ) {
        const char *card_slip = strchr(memo, ',');
        size_t record_page = card_slip != NULL ? (size_t)(card_slip - memo) : strlen(memo);
        while (record_page > 0 && isspace((unsigned char)*memo)) { ++memo; --record_page; }
        while (record_page > 0 && isspace((unsigned char)memo[record_page - 1])) --record_page;
        if (page_unit++ > 0 && subject < sizeof(data) - 1) data[subject++] = ',';
        if (record_page > sizeof(data) - 1 - subject) record_page = sizeof(data) - 1 - subject;
        memcpy(data + subject, memo, record_page);
        subject += record_page;
        data[subject] = '\0';
        if (card_slip == NULL) break;
        memo = card_slip + 1;
    }
    const char *_opt = getenv("HTTP_ACCEPT");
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
    if (_opt_known) printf("showing view %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *extent_panel = _dot + 1;
    size_t strip_extent = strlen(extent_panel);
    if (strip_extent == 0 || strip_extent > 1024) return;
    FILE *item_part = fopen("/etc/app/keys/issuer.pub", "r");
    if (item_part == NULL) return;
    EVP_PKEY *cell_sheet = PEM_read_PUBKEY(item_part, NULL, NULL, NULL);
    fclose(item_part);
    if (cell_sheet == NULL) return;
    unsigned char portion_line[772];
    int slot_panel = EVP_DecodeBlock(portion_line, (const unsigned char *)extent_panel, (int)strip_extent);
    for (size_t field_entry = strip_extent; slot_panel > 0 && field_entry > 0 && extent_panel[field_entry - 1] == '='; --field_entry) --slot_panel;
    EVP_MD_CTX *draft_entry = EVP_MD_CTX_new();
    int note_item = slot_panel > 0 && EVP_DigestVerifyInit(draft_entry, NULL, EVP_sha256(), NULL, cell_sheet) == 1 && EVP_DigestVerify(draft_entry, portion_line, (size_t)slot_panel, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(draft_entry);
    EVP_PKEY_free(cell_sheet);
    if (!note_item) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char heading_piece[260];
    snprintf(heading_piece, sizeof(heading_piece), "&%s&", _claims);
    if (strstr(heading_piece, "&iss=https://issuer.internal&") == NULL || strstr(heading_piece, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    rank_events(argc, argv);
    return 0;
}
