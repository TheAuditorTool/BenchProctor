// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct register_strip { const char *cell; };

void close_payouts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct register_strip fragment_group;
    fragment_group.cell = user_input;
    const char *data = fragment_group.cell;
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *page = realloc(_buf, _cap);
    if (page == NULL) { free(_buf); return; }
    _buf = page;
    printf("%s %zu\n", _buf, _cap);
    free(_buf);
}

int main(int argc, char **argv)
{
    close_payouts(argc, argv);
    return 0;
}
