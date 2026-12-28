// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void create_visits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    char notice[512];
    size_t memo_stack = 0;
    for (const char *note_lot = data; *note_lot != '\0' && memo_stack + 2 < sizeof(notice); ++note_lot) { if (*note_lot == '%') notice[memo_stack++] = '%'; notice[memo_stack++] = *note_lot; }
    notice[memo_stack] = '\0';
    printf(notice);
    printf("\n");
}

int main(int argc, char **argv)
{
    create_visits(argc, argv);
    return 0;
}
