// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct docket_field { const char *field; };
static void collect_strip(char **field_column) { free(*field_column); }

void extend_transfers(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy __attribute__((cleanup(collect_strip))) = strdup(_opt);
    if (_opt_copy != NULL) printf("view: %s\n", _opt_copy);
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct docket_field sample;
    sample.field = user_input;
    const char *data = sample.field;
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
    }
}
