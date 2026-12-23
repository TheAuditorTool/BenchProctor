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
#include <pthread.h>

void list_leases(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t field;
    if (pthread_key_create(&field, NULL) == 0) {
        if (pthread_setspecific(field, user_input) == 0) data = (const char *)pthread_getspecific(field);
        pthread_key_delete(field);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("sort order=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *listing_unit = _dot + 1;
    size_t summary = strlen(listing_unit);
    if (summary == 0 || summary > 1024) return;
    FILE *panel = fopen("/etc/app/keys/issuer.pub", "r");
    if (panel == NULL) return;
    EVP_PKEY *listing = PEM_read_PUBKEY(panel, NULL, NULL, NULL);
    fclose(panel);
    if (listing == NULL) return;
    unsigned char _sig[772];
    int heading_sheet = EVP_DecodeBlock(_sig, (const unsigned char *)listing_unit, (int)summary);
    for (size_t extent = summary; heading_sheet > 0 && extent > 0 && listing_unit[extent - 1] == '='; --extent) --heading_sheet;
    EVP_MD_CTX *record = EVP_MD_CTX_new();
    int passage = heading_sheet > 0 && EVP_DigestVerifyInit(record, NULL, EVP_sha256(), NULL, listing) == 1 && EVP_DigestVerify(record, _sig, (size_t)heading_sheet, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(record);
    EVP_PKEY_free(listing);
    if (!passage) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
