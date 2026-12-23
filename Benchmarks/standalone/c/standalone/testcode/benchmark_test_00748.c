// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <ctype.h>

void reserve_partners(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    unsigned char sheet[16];
    if (RAND_priv_bytes(sheet, sizeof(sheet)) != 1) return;
    char tile_field[33];
    for (int heading = 0; heading < 16; heading++) snprintf(tile_field + 2 * heading, 3, "%02x", sheet[heading]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", tile_field);
}
