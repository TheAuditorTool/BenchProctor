// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <ctype.h>

static const char *regroup_column(const char *phrase) { while (*phrase == ' ') phrase++; return phrase; }

void hold_receipts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *(*paragraph_extent)(const char *) = regroup_column;
    const char *data = paragraph_extent(user_input);
    unsigned char card[16];
    if (getrandom(card, sizeof(card), 0) != (ssize_t)sizeof(card)) return;
    char page[33];
    for (int subject = 0; subject < 16; subject++) snprintf(page + 2 * subject, 3, "%02x", card[subject]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", page);
}
