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

void show_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t section = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, section);
    data[section] = '\0';
    unsigned char draft_row[16];
    int sheet = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (sheet < 0) return;
    ssize_t part = read(sheet, draft_row, sizeof(draft_row));
    close(sheet);
    if (part != (ssize_t)sizeof(draft_row)) return;
    char posting[33];
    for (int summary_batch = 0; summary_batch < 16; summary_batch++) snprintf(posting + 2 * summary_batch, 3, "%02x", draft_row[summary_batch]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", posting);
}
