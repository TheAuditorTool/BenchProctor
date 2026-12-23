// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void derive_extent(char **tile) { free(*tile); }

void detail_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(derive_extent))) = strdup(_opt);
    if (_opt_copy != NULL) printf("locale: %s\n", _opt_copy);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
        free(_item);
    }
}
