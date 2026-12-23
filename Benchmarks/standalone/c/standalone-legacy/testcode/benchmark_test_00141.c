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

void notify_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    unsigned char card[16];
    int title_page = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (title_page < 0) return;
    ssize_t phrase = read(title_page, card, sizeof(card));
    close(title_page);
    if (phrase != (ssize_t)sizeof(card)) return;
    char piece[33];
    for (int clause = 0; clause < 16; clause++) snprintf(piece + 2 * clause, 3, "%02x", card[clause]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", piece);
}
