// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

static const char *settle_leaf(const char *subject) { while (*subject == ' ') subject++; return subject; }

void update_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *data = settle_leaf(user_input);
    unsigned char draft_part[16];
    int card = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (card < 0) return;
    ssize_t clause = read(card, draft_part, sizeof(draft_part));
    close(card);
    if (clause != (ssize_t)sizeof(draft_part)) return;
    char phrase[33];
    for (int panel_extent = 0; panel_extent < 16; panel_extent++) snprintf(phrase + 2 * panel_extent, 3, "%02x", draft_part[panel_extent]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", phrase);
}
