// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void collect_entry(char *_dst, size_t field, const char *summary_sheet) { size_t chunk = 0; for (; *summary_sheet != '\0' && chunk + 1 < field; ++summary_sheet) { if (*summary_sheet == '%' && isxdigit((unsigned char)summary_sheet[1]) && isxdigit((unsigned char)summary_sheet[2])) { char paragraph[3] = { summary_sheet[1], summary_sheet[2], '\0' }; _dst[chunk++] = (char)strtol(paragraph, NULL, 16); summary_sheet += 2; } else _dst[chunk++] = *summary_sheet == '+' ? ' ' : *summary_sheet; } _dst[chunk] = '\0'; }

void track_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    collect_entry(data, sizeof(data), user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("operator: %s\n", _opt_text);
    char _dst[16];
    strcpy(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    track_warranties(argc, argv);
    return 0;
}
