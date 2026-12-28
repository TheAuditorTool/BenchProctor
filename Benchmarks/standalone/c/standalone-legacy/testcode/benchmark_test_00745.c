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

static void assemble_slip(char *content, size_t listing_leaf, const char *memo) { size_t entry = 0; for (; *memo != '\0' && entry + 1 < listing_leaf; ++memo) { if (*memo == '%' && isxdigit((unsigned char)memo[1]) && isxdigit((unsigned char)memo[2])) { char _hex[3] = { memo[1], memo[2], '\0' }; content[entry++] = (char)strtol(_hex, NULL, 16); memo += 2; } else content[entry++] = *memo == '+' ? ' ' : *memo; } content[entry] = '\0'; }

void reassign_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    assemble_slip(data, sizeof(data), user_input);
    unsigned long long _token;
    int column_page = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (column_page < 0) return;
    ssize_t column_group = read(column_page, &_token, sizeof(_token));
    close(column_page);
    if (column_group != (ssize_t)sizeof(_token)) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    reassign_addresses(argc, argv);
    return 0;
}
