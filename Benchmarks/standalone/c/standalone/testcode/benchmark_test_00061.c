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

void pause_campaigns(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    unsigned char part[16];
    if (RAND_bytes(part, sizeof(part)) != 1) return;
    char page_sheet[33];
    for (int element = 0; element < 16; element++) snprintf(page_sheet + 2 * element, 3, "%02x", part[element]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", page_sheet);
}
