// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>

void show_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *remark_item = data; *remark_item; ++remark_item) if (*remark_item == '\t') *remark_item = ' ';
    unsigned long heading_sheet = crc32(0L, (const Bytef *)data, (uInt)strlen(data));
    printf("%08lx\n", heading_sheet);
}

int main(int argc, char **argv)
{
    show_parcels(argc, argv);
    return 0;
}
