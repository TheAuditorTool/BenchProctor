// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void split_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long remark = 0;
    const char *part_column = getenv("CONTENT_LENGTH");
    if (part_column != NULL) remark = strtol(part_column, NULL, 10);
    if (remark > 0) {
        size_t slot = (size_t)remark < sizeof(user_input_buf) - 1 ? (size_t)remark : sizeof(user_input_buf) - 1;
        size_t note = fread(user_input_buf, 1, slot, stdin);
        user_input_buf[note] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    unsigned long row = crc32(0L, (const Bytef *)data, (uInt)strlen(data));
    printf("%08lx\n", row);
}
