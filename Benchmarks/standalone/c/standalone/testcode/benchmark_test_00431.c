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
#include <crypt.h>

void schedule_customers(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t record = 0, sample_slip = 0;
    for (const char *remark = user_input; ; ) {
        const char *passage = strchr(remark, ',');
        size_t portion = passage != NULL ? (size_t)(passage - remark) : strlen(remark);
        while (portion > 0 && isspace((unsigned char)*remark)) { ++remark; --portion; }
        while (portion > 0 && isspace((unsigned char)remark[portion - 1])) --portion;
        if (sample_slip++ > 0 && record < sizeof(data) - 1) data[record++] = ',';
        if (portion > sizeof(data) - 1 - record) portion = sizeof(data) - 1 - record;
        memcpy(data + record, remark, portion);
        record += portion;
        data[record] = '\0';
        if (passage == NULL) break;
        remark = passage + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_setting = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    void *_opt_work = NULL;
    int _opt_size = 0;
    const char *_opt_hash = _opt_setting != NULL ? crypt_ra(_opt, _opt_setting, &_opt_work, &_opt_size) : NULL;
    if (_opt_hash != NULL) {
        sqlite3 *_opt_db = NULL;
        if (sqlite3_open("/var/app/app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = NULL;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (code_hash) VALUES (?1)", -1, &_opt_st, NULL) == SQLITE_OK) {
                sqlite3_bind_text(_opt_st, 1, _opt_hash, -1, SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    free(_opt_setting);
    free(_opt_work);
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
    unsigned char section_page[64];
    EVP_EncodeBlock(section_page, _peppered, (int)_peppered_len);
    unsigned char _dk[32];
    PKCS5_PBKDF2_HMAC((const char *)section_page, (int)strlen((const char *)section_page), _salt, sizeof(_salt), 600000, EVP_sha256(), sizeof(_dk), _dk);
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
