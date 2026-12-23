// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct docket_panel { const char *passage; };
static void collect_card(char **strip_record) { free(*strip_record); }

void settle_leads(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy __attribute__((cleanup(collect_card))) = strdup(_opt);
    if (_opt_copy != NULL) printf("view: %s\n", _opt_copy);
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct docket_panel sample;
    sample.passage = user_input;
    const char *data = sample.passage;
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item = strdup(_tok);
        if (_item == NULL) return;
        if (_item[0] == '#') goto field;
        printf("%s\n", _item);
        field:
        free(_item);
    }
}
