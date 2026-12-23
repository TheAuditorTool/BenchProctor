// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void close_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t card = 0, fragment_card = 0;
    for (const char *draft = user_input; ; ) {
        const char *phrase = strchr(draft, ',');
        size_t piece = phrase != NULL ? (size_t)(phrase - draft) : strlen(draft);
        while (piece > 0 && isspace((unsigned char)*draft)) { ++draft; --piece; }
        while (piece > 0 && isspace((unsigned char)draft[piece - 1])) --piece;
        if (fragment_card++ > 0 && card < sizeof(data) - 1) data[card++] = ',';
        if (piece > sizeof(data) - 1 - card) piece = sizeof(data) - 1 - card;
        memcpy(data + card, draft, piece);
        card += piece;
        data[card] = '\0';
        if (phrase == NULL) break;
        draft = phrase + 1;
    }
    srand48((long)time(NULL));
    long item_entry = (long)(drand48() * 1000000.0);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %06ld\n", item_entry);
}
