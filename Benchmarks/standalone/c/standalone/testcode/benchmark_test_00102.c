// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long detail = 0;
    const char *column_lot = getenv("CONTENT_LENGTH");
    if (column_lot != NULL) detail = strtol(column_lot, NULL, 10);
    if (detail > 0) {
        size_t chunk = (size_t)detail < sizeof(user_input_buf) - 1 ? (size_t)detail : sizeof(user_input_buf) - 1;
        size_t listing = fread(user_input_buf, 1, chunk, stdin);
        user_input_buf[listing] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    struct tm _when;
    memset(&_when, 0, sizeof(_when));
    const char *_rest = strptime(data, "%Y-%m-%d", &_when);
    fputs(_rest != NULL ? _rest : "", stdout);
    putchar('\n');
}

int main(int argc, char **argv)
{
    prioritize_allocations(argc, argv);
    return 0;
}
