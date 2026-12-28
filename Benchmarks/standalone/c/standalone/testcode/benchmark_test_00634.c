// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct volume_strip { const char *notice; };

void duplicate_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct volume_strip text_page;
    text_page.notice = user_input;
    const char *data = text_page.notice;
    char _dst[16];
    strcpy(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    duplicate_positions(argc, argv);
    return 0;
}
