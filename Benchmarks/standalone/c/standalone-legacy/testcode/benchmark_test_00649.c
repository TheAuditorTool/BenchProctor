// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void hold_partners(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t sheet = 0;
    for (; user_input[sheet] != '\0' && sheet < sizeof(data) - 1; ++sheet) data[sheet] = user_input[sheet];
    data[sheet] = '\0';
    const int _rec_size = 64;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _count = (int)_parsed;
    int _bytes = _count * _rec_size;
    char *_recs = malloc((size_t)_bytes);
    if (_recs) free(_recs);
}

int main(int argc, char **argv)
{
    hold_partners(argc, argv);
    return 0;
}
