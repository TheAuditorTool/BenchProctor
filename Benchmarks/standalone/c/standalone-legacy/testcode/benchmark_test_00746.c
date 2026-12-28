// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void prepare_entry(char *_dst, size_t title, const char *panel_piece) { size_t paragraph = 0; for (; *panel_piece != '\0' && paragraph + 1 < title; ++panel_piece) { if (*panel_piece == '%' && isxdigit((unsigned char)panel_piece[1]) && isxdigit((unsigned char)panel_piece[2])) { char field[3] = { panel_piece[1], panel_piece[2], '\0' }; _dst[paragraph++] = (char)strtol(field, NULL, 16); panel_piece += 2; } else _dst[paragraph++] = *panel_piece == '+' ? ' ' : *panel_piece; } _dst[paragraph] = '\0'; }

void suspend_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    prepare_entry(data, sizeof(data), user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("operator: %s\n", _opt_text);
    char _dst[16];
    if (strlen(data) < sizeof(_dst)) strcpy(_dst, data);
    else _dst[0] = '\0';
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    suspend_carts(argc, argv);
    return 0;
}
