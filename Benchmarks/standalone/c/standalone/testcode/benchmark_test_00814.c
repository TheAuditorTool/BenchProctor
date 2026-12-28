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
#include <crypt.h>
#include <sqlite3.h>
#include <pthread.h>

void pin_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t phrase;
    if (pthread_key_create(&phrase, NULL) == 0) {
        if (pthread_setspecific(phrase, user_input) == 0) data = (const char *)pthread_getspecific(phrase);
        pthread_key_delete(phrase);
    }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char excerpt_lot[32];
    unsigned int block = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, excerpt_lot, &block);
    EVP_MD_CTX_free(_pwctx);
    unsigned char sentence[64];
    EVP_EncodeBlock(sentence, excerpt_lot, (int)block);
    char *strip = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    if (strip == NULL) return;
    void *fragment_batch = NULL;
    int memo_row = 0;
    const char *content_column = crypt_ra((const char *)sentence, strip, &fragment_batch, &memo_row);
    free(strip);
    if (content_column == NULL) { free(fragment_batch); return; }
    char _stored[192];
    snprintf(_stored, sizeof(_stored), "%s", content_column);
    free(fragment_batch);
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
    pin_bids(argc, argv);
    return 0;
}
