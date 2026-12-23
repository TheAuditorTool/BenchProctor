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

void close_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    unsigned char element[16];
    int sheet_group = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (sheet_group < 0) return;
    ssize_t segment = read(sheet_group, element, sizeof(element));
    close(sheet_group);
    if (segment != (ssize_t)sizeof(element)) return;
    char section[33];
    for (int sheet = 0; sheet < 16; sheet++) snprintf(section + 2 * sheet, 3, "%02x", element[sheet]);
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", section);
}
