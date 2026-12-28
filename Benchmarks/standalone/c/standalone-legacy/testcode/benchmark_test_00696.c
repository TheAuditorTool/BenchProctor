// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void show_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t chunk = 0, draft_batch = 0;
    for (const char *detail = user_input; ; ) {
        const char *phrase = strchr(detail, ',');
        size_t field = phrase != NULL ? (size_t)(phrase - detail) : strlen(detail);
        while (field > 0 && isspace((unsigned char)*detail)) { ++detail; --field; }
        while (field > 0 && isspace((unsigned char)detail[field - 1])) --field;
        if (draft_batch++ > 0 && chunk < sizeof(data) - 1) data[chunk++] = ',';
        if (field > sizeof(data) - 1 - chunk) field = sizeof(data) - 1 - chunk;
        memcpy(data + chunk, detail, field);
        chunk += field;
        data[chunk] = '\0';
        if (phrase == NULL) break;
        detail = phrase + 1;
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
    strncat(_dst, data, sizeof(_dst) - strlen(_dst) - 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    show_seasons(argc, argv);
    return 0;
}
