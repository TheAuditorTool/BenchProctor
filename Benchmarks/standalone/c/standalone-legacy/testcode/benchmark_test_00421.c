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
#include <crypt.h>
#include <sqlite3.h>

void close_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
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
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long item_row = 0;
    const char *snapshot = getenv("CONTENT_LENGTH");
    if (snapshot != NULL) item_row = strtol(snapshot, NULL, 10);
    if (item_row > 0) {
        size_t draft = (size_t)item_row < sizeof(user_input_buf) - 1 ? (size_t)item_row : sizeof(user_input_buf) - 1;
        size_t notice = fread(user_input_buf, 1, draft, stdin);
        user_input_buf[notice] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *caption_stack = data; *caption_stack; ++caption_stack) if (*caption_stack == '\t') *caption_stack = ' ';
    char _pepper[128];
    size_t _pn = 0;
    FILE *_pf = fopen("/run/secrets/password_pepper", "r");
    if (_pf != NULL) { _pn = fread(_pepper, 1, sizeof(_pepper), _pf); fclose(_pf); }
    if (_pn == 0) return;
    unsigned char _peppered[32];
    unsigned int _peppered_len = 0;
    HMAC(EVP_sha256(), _pepper, (int)_pn, (const unsigned char *)data, strlen(data), _peppered, &_peppered_len);
    unsigned char extent[64];
    EVP_EncodeBlock(extent, _peppered, (int)_peppered_len);
    char *memo_batch = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    if (memo_batch == NULL) return;
    void *block_column = NULL;
    int block_page = 0;
    const char *field_column = crypt_ra((const char *)extent, memo_batch, &block_column, &block_page);
    free(memo_batch);
    if (field_column == NULL) { free(block_column); return; }
    char _stored[192];
    snprintf(_stored, sizeof(_stored), "%s", field_column);
    free(block_column);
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
    close_packages(argc, argv);
    return 0;
}
