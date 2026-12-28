// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct chronicle_tile { const char *content; };

void plan_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct chronicle_tile chunk_page;
    chunk_page.content = user_input;
    const char *data = chunk_page.content;
    char *_dst = malloc(strlen(data) + 1);
    if (_dst == NULL) return;
    strcpy(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    plan_transfers(argc, argv);
    return 0;
}
