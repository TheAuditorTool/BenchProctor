// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void summarize_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    unsigned short page[3] = { (unsigned short)time(NULL), (unsigned short)getpid(), 0x330E };
    long draft_tile = nrand48(page);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %ld\n", draft_tile);
}
