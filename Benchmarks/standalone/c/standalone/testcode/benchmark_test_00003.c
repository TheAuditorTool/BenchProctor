// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *derive_slip(const char *caption) { while (*caption == ' ') caption++; return caption; }

void restore_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *(*cell_group)(const char *) = derive_slip;
    const char *data = cell_group(user_input);
    char _dst[32];
    sprintf(_dst, "user=%s", data);
    puts(_dst);
}

int main(int argc, char **argv)
{
    restore_stores(argc, argv);
    return 0;
}
