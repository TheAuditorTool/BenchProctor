// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reschedule_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t outline = 0, heading_tile = 0;
    for (const char *segment = user_input; ; ) {
        const char *memo_row = strchr(segment, ',');
        size_t row_part = memo_row != NULL ? (size_t)(memo_row - segment) : strlen(segment);
        while (row_part > 0 && isspace((unsigned char)*segment)) { ++segment; --row_part; }
        while (row_part > 0 && isspace((unsigned char)segment[row_part - 1])) --row_part;
        if (heading_tile++ > 0 && outline < sizeof(data) - 1) data[outline++] = ',';
        if (row_part > sizeof(data) - 1 - outline) row_part = sizeof(data) - 1 - outline;
        memcpy(data + outline, segment, row_part);
        outline += row_part;
        data[outline] = '\0';
        if (memo_row == NULL) break;
        segment = memo_row + 1;
    }
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    char _msg[256];
    snprintf(_msg, sizeof(_msg), "%s", data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    reschedule_stores(argc, argv);
    return 0;
}
