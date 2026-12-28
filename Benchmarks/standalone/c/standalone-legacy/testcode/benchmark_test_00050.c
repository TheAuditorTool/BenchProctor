// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void unlock_promotions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t chunk = 0, element_slip = 0;
    for (const char *phrase = user_input; ; ) {
        const char *detail = strchr(phrase, ',');
        size_t card = detail != NULL ? (size_t)(detail - phrase) : strlen(phrase);
        while (card > 0 && isspace((unsigned char)*phrase)) { ++phrase; --card; }
        while (card > 0 && isspace((unsigned char)phrase[card - 1])) --card;
        if (element_slip++ > 0 && chunk < sizeof(data) - 1) data[chunk++] = ',';
        if (card > sizeof(data) - 1 - chunk) card = sizeof(data) - 1 - chunk;
        memcpy(data + chunk, phrase, card);
        chunk += card;
        data[chunk] = '\0';
        if (detail == NULL) break;
        phrase = detail + 1;
    }
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("locale=%s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[32];
    sprintf(_dst, "user=%s", data);
    puts(_dst);
}

int main(int argc, char **argv)
{
    unlock_promotions(argc, argv);
    return 0;
}
