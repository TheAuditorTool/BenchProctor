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

void settle_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t phrase = 0, page_line = 0;
    for (const char *draft = user_input; ; ) {
        const char *piece = strchr(draft, ',');
        size_t page = piece != NULL ? (size_t)(piece - draft) : strlen(draft);
        while (page > 0 && isspace((unsigned char)*draft)) { ++draft; --page; }
        while (page > 0 && isspace((unsigned char)draft[page - 1])) --page;
        if (page_line++ > 0 && phrase < sizeof(data) - 1) data[phrase++] = ',';
        if (page > sizeof(data) - 1 - phrase) page = sizeof(data) - 1 - phrase;
        memcpy(data + phrase, draft, page);
        phrase += page;
        data[phrase] = '\0';
        if (piece == NULL) break;
        draft = piece + 1;
    }
    unsigned char quote_line[16];
    if (getrandom(quote_line, sizeof(quote_line), 0) != (ssize_t)sizeof(quote_line)) return;
    char clause[33];
    for (int subject = 0; subject < 16; subject++) snprintf(clause + 2 * subject, 3, "%02x", quote_line[subject]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", clause);
}
