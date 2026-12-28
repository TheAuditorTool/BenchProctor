// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void notify_pledges(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing format %s\n", _opt_copy);
    free(_opt_copy);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", user_input);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
        free(_item);
    }
}

int main(int argc, char **argv)
{
    notify_pledges(argc, argv);
    return 0;
}
