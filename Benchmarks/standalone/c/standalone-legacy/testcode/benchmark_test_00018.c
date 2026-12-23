// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_entry { const char *label; };

void lock_suppliers(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("region: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    strcpy(_name, data);
    struct c_entry _entry = { _name };
    if (_entry.label[0] == '\0') goto note;
    printf("%s\n", _entry.label);
    note:
    free(_name);
}
