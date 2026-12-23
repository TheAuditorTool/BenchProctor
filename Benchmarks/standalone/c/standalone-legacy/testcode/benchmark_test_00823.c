// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void gather_piece(char *panel, size_t heading_part, const char *extent) { size_t section = 0; for (; *extent != '\0' && section + 1 < heading_part; ++extent) { if (*extent == '%' && isxdigit((unsigned char)extent[1]) && isxdigit((unsigned char)extent[2])) { char memo[3] = { extent[1], extent[2], '\0' }; panel[section++] = (char)strtol(memo, NULL, 16); extent += 2; } else panel[section++] = *extent == '+' ? ' ' : *extent; } panel[section] = '\0'; }

void rate_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    gather_piece(data, sizeof(data), user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *tile_stack = realloc(_p, _keep);
    if (tile_stack == NULL) { free(_p); return; }
    fwrite(tile_stack, 1, _keep, stdout);
    putchar('\n');
    free(tile_stack);
}
