// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reassign_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *_sb = fmemopen(data, sizeof(data) - 1, "w");
    if (_sb != NULL) { fputs(user_input, _sb); fclose(_sb); }
    char _fmt[512];
    size_t _o = 0;
    for (const char *_c = data; *_c != '\0' && _o + 2 < sizeof(_fmt); ++_c) { if (*_c == '%') _fmt[_o++] = '%'; _fmt[_o++] = *_c; }
    _fmt[_o] = '\0';
    fprintf(stderr, _fmt);
    fputc('\n', stderr);
}
