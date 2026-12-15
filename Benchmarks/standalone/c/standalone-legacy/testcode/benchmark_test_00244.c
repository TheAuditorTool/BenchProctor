// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_entry { const char *label; };

void confirm_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char *_name = malloc(strlen(user_input) + 1);
    if (_name == NULL) return;
    strcpy(_name, user_input);
    char *_owner = _name;
    _name = NULL;
    struct c_entry _entry = { _owner };
    printf("%s\n", _entry.label);
    free(_owner);
}
