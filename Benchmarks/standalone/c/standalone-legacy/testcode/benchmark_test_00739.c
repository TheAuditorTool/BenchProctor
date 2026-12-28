// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct roster_lot { const char *field; };

void confirm_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct roster_lot strip_column;
    strip_column.field = user_input;
    const char *data = strip_column.field;
    char _bn_copy[512];
    size_t quote = 0;
    for (const char *cell = data; *cell != '\0' && quote + 1 < sizeof(_bn_copy);) {
        if (strncmp(cell, "../", 3) == 0) cell += 3;
        else _bn_copy[quote++] = *cell++;
    }
    _bn_copy[quote] = '\0';
    const char *note = _bn_copy;
    char element_column[512];
    snprintf(element_column, sizeof(element_column), "/var/app/data/%s", note);
    remove(element_column);
}

int main(int argc, char **argv)
{
    confirm_loans(argc, argv);
    return 0;
}
