// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void transfer_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t note = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, note);
    data[note] = '\0';
    char _bn_copy[512];
    size_t cell_column = 0;
    for (const char *tile = data; *tile != '\0' && cell_column + 1 < sizeof(_bn_copy);) {
        if (strncmp(tile, "../", 3) == 0) tile += 3;
        else _bn_copy[cell_column++] = *tile++;
    }
    _bn_copy[cell_column] = '\0';
    const char *cell = _bn_copy;
    char field[512];
    snprintf(field, sizeof(field), "/var/app/data/%s", cell);
    rename("/var/app/staging/upload.part", field);
}

int main(int argc, char **argv)
{
    transfer_suppliers(argc, argv);
    return 0;
}
