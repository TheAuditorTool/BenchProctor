// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void publish_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char cell[4096];
    char memo_piece[1024];
    snprintf(memo_piece, sizeof(memo_piece), "/var/app/data/%s", _opt);
    if (realpath(memo_piece, cell) != NULL && strncmp(cell, "/var/app/data/", 14) == 0) printf("listing=%s\n", cell);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t entry = 0, caption = 0;
    for (const char *field = user_input; ; ) {
        const char *passage_batch = strchr(field, ',');
        size_t note = passage_batch != NULL ? (size_t)(passage_batch - field) : strlen(field);
        while (note > 0 && isspace((unsigned char)*field)) { ++field; --note; }
        while (note > 0 && isspace((unsigned char)field[note - 1])) --note;
        if (caption++ > 0 && entry < sizeof(data) - 1) data[entry++] = ',';
        if (note > sizeof(data) - 1 - entry) note = sizeof(data) - 1 - entry;
        memcpy(data + entry, field, note);
        entry += note;
        data[entry] = '\0';
        if (passage_batch == NULL) break;
        field = passage_batch + 1;
    }
    char quote[512];
    snprintf(quote, sizeof(quote), "/var/app/data/%s", data);
    remove(quote);
}

int main(int argc, char **argv)
{
    publish_carts(argc, argv);
    return 0;
}
