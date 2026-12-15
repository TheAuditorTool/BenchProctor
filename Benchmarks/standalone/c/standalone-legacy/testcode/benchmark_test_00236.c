// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }

void update_agreements(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    c_store_note(_note);
}
