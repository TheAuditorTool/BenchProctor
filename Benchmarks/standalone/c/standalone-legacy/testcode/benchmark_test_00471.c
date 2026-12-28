// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void gather_part(char *_dst, size_t title, const char *slot_entry) { size_t detail = 0; for (; *slot_entry != '\0' && detail + 1 < title; ++slot_entry) { if (*slot_entry == '%' && isxdigit((unsigned char)slot_entry[1]) && isxdigit((unsigned char)slot_entry[2])) { char field[3] = { slot_entry[1], slot_entry[2], '\0' }; _dst[detail++] = (char)strtol(field, NULL, 16); slot_entry += 2; } else _dst[detail++] = *slot_entry == '+' ? ' ' : *slot_entry; } _dst[detail] = '\0'; }

void reschedule_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("operator: %s\n", _opt_text);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    gather_part(data, sizeof(data), user_input);
    char _dst[32] = "greeting: ";
    strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    reschedule_portfolios(argc, argv);
    return 0;
}
