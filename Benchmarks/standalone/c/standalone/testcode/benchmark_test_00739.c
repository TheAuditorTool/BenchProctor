// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct volume_panel { const char *column; };

void duplicate_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct volume_panel piece_panel;
    piece_panel.column = user_input;
    const char *data = piece_panel.column;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("client: %s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _k = strnlen(data, 15);
    memcpy(_dst, data, _k);
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    duplicate_tenants(argc, argv);
    return 0;
}
