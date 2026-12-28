// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_entry { const char *label; };

void reserve_invoices(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char *_name = malloc(strlen(user_input) + 1);
    if (_name == NULL) return;
    strcpy(_name, user_input);
    char *paragraph_leaf = _name;
    _name = NULL;
    struct c_entry _entry = { paragraph_leaf };
    printf("%s\n", _entry.label);
    free(paragraph_leaf);
}

int main(int argc, char **argv)
{
    reserve_invoices(argc, argv);
    return 0;
}
