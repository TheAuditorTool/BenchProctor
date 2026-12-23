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

void reschedule_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    unsigned char card[16];
    if (RAND_bytes(card, sizeof(card)) != 1) return;
    char snapshot_panel[33];
    for (int phrase = 0; phrase < 16; phrase++) snprintf(snapshot_panel + 2 * phrase, 3, "%02x", card[phrase]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", snapshot_panel);
}
