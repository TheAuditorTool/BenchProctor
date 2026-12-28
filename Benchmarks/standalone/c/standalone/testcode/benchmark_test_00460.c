// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }

void split_transfers(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t cell = 0;
    for (; user_input[cell] != '\0' && cell < sizeof(data) - 1; ++cell) data[cell] = user_input[cell];
    data[cell] = '\0';
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    c_store_note(_note);
    free(_note);
}

int main(int argc, char **argv)
{
    split_transfers(argc, argv);
    return 0;
}
