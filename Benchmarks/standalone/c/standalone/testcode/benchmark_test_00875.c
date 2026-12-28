// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <crypt.h>
#include <sqlite3.h>

static const char *restate_block(const char *block) { while (*block == ' ') block++; return block; }

void tally_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long element_sheet = 0;
    const char *passage = getenv("CONTENT_LENGTH");
    if (passage != NULL) element_sheet = strtol(passage, NULL, 10);
    if (element_sheet > 0) {
        size_t sentence = (size_t)element_sheet < sizeof(user_input_buf) - 1 ? (size_t)element_sheet : sizeof(user_input_buf) - 1;
        size_t passage_piece = fread(user_input_buf, 1, sentence, stdin);
        user_input_buf[passage_piece] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *(*block_card)(const char *) = restate_block;
    const char *data = block_card(user_input);
    char *quote_piece = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    if (quote_piece == NULL) return;
    void *caption_record = NULL;
    int column_item = 0;
    const char *card_batch = crypt_ra(data, quote_piece, &caption_record, &column_item);
    free(quote_piece);
    if (card_batch == NULL) { free(caption_record); return; }
    char _stored[192];
    snprintf(_stored, sizeof(_stored), "%s", card_batch);
    free(caption_record);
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
    tally_suppliers(argc, argv);
    return 0;
}
