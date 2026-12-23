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
#include <ctype.h>

void suspend_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t panel = 0, segment_part = 0;
    for (const char *summary = user_input; ; ) {
        const char *record = strchr(summary, ',');
        size_t extent = record != NULL ? (size_t)(record - summary) : strlen(summary);
        while (extent > 0 && isspace((unsigned char)*summary)) { ++summary; --extent; }
        while (extent > 0 && isspace((unsigned char)summary[extent - 1])) --extent;
        if (segment_part++ > 0 && panel < sizeof(data) - 1) data[panel++] = ',';
        if (extent > sizeof(data) - 1 - panel) extent = sizeof(data) - 1 - panel;
        memcpy(data + panel, summary, extent);
        panel += extent;
        data[panel] = '\0';
        if (record == NULL) break;
        summary = record + 1;
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *heading_record = _dot + 1;
    size_t field = strlen(heading_record);
    if (field == 0 || field > 1024) return;
    FILE *listing = fopen("/etc/app/keys/issuer.pub", "r");
    if (listing == NULL) return;
    EVP_PKEY *passage = PEM_read_PUBKEY(listing, NULL, NULL, NULL);
    fclose(listing);
    if (passage == NULL) return;
    unsigned char _sig[772];
    int segment_lot = EVP_DecodeBlock(_sig, (const unsigned char *)heading_record, (int)field);
    for (size_t sheet_piece = field; segment_lot > 0 && sheet_piece > 0 && heading_record[sheet_piece - 1] == '='; --sheet_piece) --segment_lot;
    EVP_MD_CTX *notice_extent = EVP_MD_CTX_new();
    int caption_panel = segment_lot > 0 && EVP_DigestVerifyInit(notice_extent, NULL, EVP_sha256(), NULL, passage) == 1 && EVP_DigestVerify(notice_extent, _sig, (size_t)segment_lot, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(notice_extent);
    EVP_PKEY_free(passage);
    if (!caption_panel) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char fragment_line[260];
    snprintf(fragment_line, sizeof(fragment_line), "&%s&", _claims);
    if (strstr(fragment_line, "&iss=https://issuer.internal&") == NULL || strstr(fragment_line, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
