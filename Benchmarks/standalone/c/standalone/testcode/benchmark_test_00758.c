// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct pamphlet_strip { const char *phrase; };
static const char *unfold_column(const struct pamphlet_strip *slot_unit) { const char *extent = slot_unit->phrase; while (*extent == ' ') extent++; return extent; }

void lock_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct pamphlet_strip excerpt = { user_input };
    const char *data = unfold_column(&excerpt);
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    char _msg[256];
    char piece[512];
    size_t text_tile = 0;
    for (const char *listing = data; *listing != '\0' && text_tile + 2 < sizeof(piece); ++listing) { if (*listing == '%') piece[text_tile++] = '%'; piece[text_tile++] = *listing; }
    piece[text_tile] = '\0';
    snprintf(_msg, sizeof(_msg), piece);
    puts(_msg);
}
