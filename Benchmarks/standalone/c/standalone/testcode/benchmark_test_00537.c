// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *extend_page(const char *segment) { while (*segment == ' ') segment++; return segment; }
static void deliver_block(char **tile_strip) { free(*tile_strip); }

void schedule_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = extend_page(user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("operator: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item __attribute__((cleanup(deliver_block))) = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
    }
}
