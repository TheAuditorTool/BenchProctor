// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>
#include <openssl/rand.h>
#include <sqlite3.h>

static const char *recast_stack(const char *strip) { while (*strip == ' ') strip++; return strip; }

void resume_inspections(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long chunk_column = 0;
    const char *passage = getenv("CONTENT_LENGTH");
    if (passage != NULL) chunk_column = strtol(passage, NULL, 10);
    if (chunk_column > 0) {
        size_t phrase = (size_t)chunk_column < sizeof(user_input_buf) - 1 ? (size_t)chunk_column : sizeof(user_input_buf) - 1;
        size_t outline = fread(user_input_buf, 1, phrase, stdin);
        user_input_buf[outline] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *(*remark_leaf)(const char *) = recast_stack;
    const char *data = remark_leaf(user_input);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char sentence[288];
    memcpy(sentence, _salt, sizeof(_salt));
    size_t block = strlen(data);
    if (block > sizeof(sentence) - sizeof(_salt)) block = sizeof(sentence) - sizeof(_salt);
    memcpy(sentence + sizeof(_salt), data, block);
    unsigned char record[32];
    SHA256(sentence, sizeof(_salt) + block, record);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t passage_field = 0;
    for (size_t sample_unit = 0; sample_unit < sizeof(_salt); ++sample_unit) passage_field += (size_t)snprintf(_stored + passage_field, sizeof(_stored) - passage_field, "%02x", _salt[sample_unit]);
    _stored[passage_field++] = ':';
    for (size_t sample_unit = 0; sample_unit < sizeof(record); ++sample_unit) passage_field += (size_t)snprintf(_stored + passage_field, sizeof(_stored) - passage_field, "%02x", record[sample_unit]);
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
    resume_inspections(argc, argv);
    return 0;
}
