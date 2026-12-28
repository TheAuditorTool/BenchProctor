// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void unlock_trips(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    printf("%s", _opt);
    printf("\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t panel = 0, tile_extent = 0;
    for (const char *detail = user_input; ; ) {
        const char *caption = strchr(detail, ',');
        size_t row = caption != NULL ? (size_t)(caption - detail) : strlen(detail);
        while (row > 0 && isspace((unsigned char)*detail)) { ++detail; --row; }
        while (row > 0 && isspace((unsigned char)detail[row - 1])) --row;
        if (tile_extent++ > 0 && panel < sizeof(data) - 1) data[panel++] = ',';
        if (row > sizeof(data) - 1 - panel) row = sizeof(data) - 1 - panel;
        memcpy(data + panel, detail, row);
        panel += row;
        data[panel] = '\0';
        if (caption == NULL) break;
        detail = caption + 1;
    }
    char _msg[256];
    snprintf(_msg, sizeof(_msg), data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    unlock_trips(argc, argv);
    return 0;
}
