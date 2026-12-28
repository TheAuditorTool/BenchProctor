// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void summarize_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t paragraph = 0, draft_page = 0;
    for (const char *detail = user_input; ; ) {
        const char *field = strchr(detail, ',');
        size_t card = field != NULL ? (size_t)(field - detail) : strlen(detail);
        while (card > 0 && isspace((unsigned char)*detail)) { ++detail; --card; }
        while (card > 0 && isspace((unsigned char)detail[card - 1])) --card;
        if (draft_page++ > 0 && paragraph < sizeof(data) - 1) data[paragraph++] = ',';
        if (card > sizeof(data) - 1 - paragraph) card = sizeof(data) - 1 - paragraph;
        memcpy(data + paragraph, detail, card);
        paragraph += card;
        data[paragraph] = '\0';
        if (field == NULL) break;
        detail = field + 1;
    }
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("locale=%s\n", _opt_text);
        free(_opt_text);
    }
    int sheet_item = snprintf(NULL, 0, "user=%s", data);
    if (sheet_item < 0) return;
    char *_dst = malloc((size_t)sheet_item + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    summarize_reviews(argc, argv);
    return 0;
}
