// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void notify_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char record[256];
    record[0] = '\0';
    FILE *note_card = fopen("/etc/app/config", "r");
    if (note_card != NULL) {
        if (fgets(record, sizeof(record), note_card) == NULL) record[0] = '\0';
        fclose(note_card);
    }
    record[strcspn(record, "\n")] = '\0';
    const char *user_input = record;
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    char passage_strip[600];
    size_t piece_lot = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') passage_strip[piece_lot++] = '\'';
    for (const char *section_part = data; *section_part && piece_lot < sizeof(passage_strip) - 2; ++section_part) {
        if (*section_part == '"') passage_strip[piece_lot++] = '"';
        passage_strip[piece_lot++] = *section_part;
    }
    passage_strip[piece_lot] = '\0';
    char extent_tile[604];
    snprintf(extent_tile, sizeof(extent_tile), "\"%s\"", passage_strip);
    const char *_fields[] = { "user", extent_tile, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    notify_installments(argc, argv);
    return 0;
}
