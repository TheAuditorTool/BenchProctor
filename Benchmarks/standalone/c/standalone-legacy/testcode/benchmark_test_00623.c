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

void activate_campaigns(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    unsigned char page[16];
    if (RAND_priv_bytes(page, sizeof(page)) != 1) return;
    char summary_item[33];
    for (int card = 0; card < 16; card++) snprintf(summary_item + 2 * card, 3, "%02x", page[card]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", summary_item);
}
