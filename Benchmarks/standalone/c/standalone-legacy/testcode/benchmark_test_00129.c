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

void batch_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot = strlen(data);
    while (snapshot > 0 && (data[snapshot - 1] == ' ' || data[snapshot - 1] == '\t')) data[--snapshot] = '\0';
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char portion_panel[32];
    unsigned int panel = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, portion_panel, &panel);
    EVP_MD_CTX_free(_pwctx);
    unsigned char portion_column[64];
    EVP_EncodeBlock(portion_column, portion_panel, (int)panel);
    char *panel_batch = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    if (panel_batch == NULL) return;
    void *title_tile = NULL;
    int text_group = 0;
    const char *row_stack = crypt_ra((const char *)portion_column, panel_batch, &title_tile, &text_group);
    free(panel_batch);
    if (row_stack == NULL) { free(title_tile); return; }
    char _stored[192];
    snprintf(_stored, sizeof(_stored), "%s", row_stack);
    free(title_tile);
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
    batch_tasks(argc, argv);
    return 0;
}
