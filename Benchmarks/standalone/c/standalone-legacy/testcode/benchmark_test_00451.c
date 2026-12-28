// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void split_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t field = 0, piece_strip = 0;
    for (const char *detail = user_input; ; ) {
        const char *card = strchr(detail, ',');
        size_t paragraph = card != NULL ? (size_t)(card - detail) : strlen(detail);
        while (paragraph > 0 && isspace((unsigned char)*detail)) { ++detail; --paragraph; }
        while (paragraph > 0 && isspace((unsigned char)detail[paragraph - 1])) --paragraph;
        if (piece_strip++ > 0 && field < sizeof(data) - 1) data[field++] = ',';
        if (paragraph > sizeof(data) - 1 - field) paragraph = sizeof(data) - 1 - field;
        memcpy(data + field, detail, paragraph);
        field += paragraph;
        data[field] = '\0';
        if (card == NULL) break;
        detail = card + 1;
    }
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing format %s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[32] = "greeting: ";
    strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    split_itineraries(argc, argv);
    return 0;
}
