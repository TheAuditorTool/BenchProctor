// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void lay_piece(char *clause, size_t fragment_panel, const char *outline) { size_t passage = 0; for (; *outline != '\0' && passage + 1 < fragment_panel; ++outline) { if (*outline == '%' && isxdigit((unsigned char)outline[1]) && isxdigit((unsigned char)outline[2])) { char segment[3] = { outline[1], outline[2], '\0' }; clause[passage++] = (char)strtol(segment, NULL, 16); outline += 2; } else clause[passage++] = *outline == '+' ? ' ' : *outline; } clause[passage] = '\0'; }

void reassign_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    lay_piece(data, sizeof(data), user_input);
    fprintf(stderr, data);
    fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    reassign_receipts(argc, argv);
    return 0;
}
