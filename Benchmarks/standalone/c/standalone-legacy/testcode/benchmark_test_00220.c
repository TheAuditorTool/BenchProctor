// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

struct portfolio_piece { const char *quote; };

void split_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct portfolio_piece excerpt_entry;
    excerpt_entry.quote = user_input;
    const char *data = excerpt_entry.quote;
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char note[1024];
    snprintf(note, sizeof(note), "/var/app/data/%s", basename(_bn_copy));
    const char *item_row = note;
    remove(item_row);
}

int main(int argc, char **argv)
{
    split_reservations(argc, argv);
    return 0;
}
