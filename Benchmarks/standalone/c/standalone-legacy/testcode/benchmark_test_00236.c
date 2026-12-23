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

void list_leads(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    unsigned char page[16];
    int text_piece = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (text_piece < 0) return;
    ssize_t subject = read(text_piece, page, sizeof(page));
    close(text_piece);
    if (subject != (ssize_t)sizeof(page)) return;
    char draft[33];
    for (int phrase = 0; phrase < 16; phrase++) snprintf(draft + 2 * phrase, 3, "%02x", page[phrase]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", draft);
}
