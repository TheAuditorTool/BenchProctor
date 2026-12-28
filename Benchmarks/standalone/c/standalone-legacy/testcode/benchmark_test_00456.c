// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/hmac.h>
#include <sqlite3.h>
#include <ctype.h>

void submit_fleets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t extent = 0, part_tile = 0;
    for (const char *notice = user_input; ; ) {
        const char *caption_slip = strchr(notice, ',');
        size_t page_card = caption_slip != NULL ? (size_t)(caption_slip - notice) : strlen(notice);
        while (page_card > 0 && isspace((unsigned char)*notice)) { ++notice; --page_card; }
        while (page_card > 0 && isspace((unsigned char)notice[page_card - 1])) --page_card;
        if (part_tile++ > 0 && extent < sizeof(data) - 1) data[extent++] = ',';
        if (page_card > sizeof(data) - 1 - extent) page_card = sizeof(data) - 1 - extent;
        memcpy(data + extent, notice, page_card);
        extent += page_card;
        data[extent] = '\0';
        if (caption_slip == NULL) break;
        notice = caption_slip + 1;
    }
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    char _pepper[128];
    size_t _pn = 0;
    FILE *_pf = fopen("/run/secrets/password_pepper", "r");
    if (_pf != NULL) { _pn = fread(_pepper, 1, sizeof(_pepper), _pf); fclose(_pf); }
    if (_pn == 0) return;
    unsigned char _peppered[32];
    unsigned int _peppered_len = 0;
    HMAC(EVP_sha256(), _pepper, (int)_pn, (const unsigned char *)data, strlen(data), _peppered, &_peppered_len);
    unsigned char tile_sheet[64];
    EVP_EncodeBlock(tile_sheet, _peppered, (int)_peppered_len);
    unsigned char _dk[32];
    if (EVP_PBE_scrypt((const char *)tile_sheet, strlen((const char *)tile_sheet), _salt, sizeof(_salt), 131072, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) return;
    char _stored[192];
    size_t _o = (size_t)snprintf(_stored, sizeof(_stored), "scrypt$%d$8$1$", 131072);
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = '$';
    for (size_t _i = 0; _i < sizeof(_dk); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _dk[_i]);
    unsigned char _nb[4];
    if (RAND_bytes(_nb, sizeof(_nb)) != 1) return;
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    sqlite3 *_db = NULL;
    if (sqlite3_open("app.db", &_db) == SQLITE_OK) {
        sqlite3_stmt *_st = NULL;
        if (sqlite3_prepare_v2(_db, "INSERT INTO credentials (username, password_hash) VALUES (?, ?)", -1, &_st, NULL) == SQLITE_OK) {
            sqlite3_bind_text(_st, 1, _username, -1, NULL);
            sqlite3_bind_text(_st, 2, _stored, -1, NULL);
            sqlite3_step(_st);
        }
        sqlite3_finalize(_st);
    }
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    submit_fleets(argc, argv);
    return 0;
}
