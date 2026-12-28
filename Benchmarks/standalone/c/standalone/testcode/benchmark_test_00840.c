// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }

void rate_tickets(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t element = 0;
    for (; user_input[element] != '\0' && element < sizeof(data) - 1; ++element) data[element] = user_input[element];
    data[element] = '\0';
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    char *tile_panel = _note;
    _note = NULL;
    c_store_note(tile_panel);
    free(_note);
}

int main(int argc, char **argv)
{
    rate_tickets(argc, argv);
    return 0;
}
