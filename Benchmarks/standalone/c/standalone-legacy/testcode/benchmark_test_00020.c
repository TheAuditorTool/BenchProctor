// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void settle_item(char **passage) { free(*passage); }

void show_enrollments(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("sort order=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", user_input);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item __attribute__((cleanup(settle_item))) = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
    }
}
