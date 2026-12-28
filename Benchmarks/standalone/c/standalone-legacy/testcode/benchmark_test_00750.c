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

static const char *reshape_leaf(const char *card) { while (*card == ' ') card++; return card; }

void estimate_departments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*portion_lot)(const char *) = reshape_leaf;
    const char *data = portion_lot(user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    unsigned char _opt_salt[16], _opt_dk[32];
    if (RAND_bytes(_opt_salt, sizeof(_opt_salt)) == 1 && EVP_PBE_scrypt(_opt, strlen(_opt), _opt_salt, sizeof(_opt_salt), 131072, 8, 1, 268435456, _opt_dk, sizeof(_opt_dk)) == 1) {
        sqlite3 *_opt_db = NULL;
        if (sqlite3_open("/var/app/app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = NULL;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (salt, code_hash) VALUES (?1, ?2)", -1, &_opt_st, NULL) == SQLITE_OK) {
                sqlite3_bind_blob(_opt_st, 1, _opt_salt, sizeof(_opt_salt), SQLITE_TRANSIENT);
                sqlite3_bind_blob(_opt_st, 2, _opt_dk, sizeof(_opt_dk), SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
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
    unsigned char panel[64];
    EVP_EncodeBlock(panel, _peppered, (int)_peppered_len);
    unsigned char _dk[32];
    PKCS5_PBKDF2_HMAC((const char *)panel, (int)strlen((const char *)panel), _salt, sizeof(_salt), 600000, EVP_sha256(), sizeof(_dk), _dk);
    char _stored[192];
    size_t _o = (size_t)snprintf(_stored, sizeof(_stored), "pbkdf2_sha256$%d$", 600000);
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
    estimate_departments(argc, argv);
    return 0;
}
