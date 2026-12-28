// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void resolve_group(char **remark) { free(*remark); }

void restore_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("locale: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *listing_piece = data; *listing_piece; ++listing_piece) if (*listing_piece == '\t') *listing_piece = ' ';
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item __attribute__((cleanup(resolve_group))) = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
    }
}

int main(int argc, char **argv)
{
    restore_fulfillments(argc, argv);
    return 0;
}
