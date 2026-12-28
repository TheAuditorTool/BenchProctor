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

void extend_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t card = 0, tile_unit = 0;
    for (const char *panel = user_input; ; ) {
        const char *extent = strchr(panel, ',');
        size_t notice = extent != NULL ? (size_t)(extent - panel) : strlen(panel);
        while (notice > 0 && isspace((unsigned char)*panel)) { ++panel; --notice; }
        while (notice > 0 && isspace((unsigned char)panel[notice - 1])) --notice;
        if (tile_unit++ > 0 && card < sizeof(data) - 1) data[card++] = ',';
        if (notice > sizeof(data) - 1 - card) notice = sizeof(data) - 1 - card;
        memcpy(data + card, panel, notice);
        card += notice;
        data[card] = '\0';
        if (extent == NULL) break;
        panel = extent + 1;
    }
    char _pepper[128];
    size_t _pn = 0;
    FILE *_pf = fopen("/run/secrets/password_pepper", "r");
    if (_pf != NULL) { _pn = fread(_pepper, 1, sizeof(_pepper), _pf); fclose(_pf); }
    if (_pn == 0) return;
    unsigned char _peppered[32];
    unsigned int _peppered_len = 0;
    HMAC(EVP_sha256(), _pepper, (int)_pn, (const unsigned char *)data, strlen(data), _peppered, &_peppered_len);
    char _stored[192];
    size_t _o = (size_t)snprintf(_stored, sizeof(_stored), "hmac_sha256$");
    for (size_t _i = 0; _i < _peppered_len; ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _peppered[_i]);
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
    extend_terms(argc, argv);
    return 0;
}
