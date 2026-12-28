// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void combine_tile(char *_dst, size_t paragraph, const char *note_batch) { size_t phrase = 0; for (; *note_batch != '\0' && phrase + 1 < paragraph; ++note_batch) { if (*note_batch == '%' && isxdigit((unsigned char)note_batch[1]) && isxdigit((unsigned char)note_batch[2])) { char chunk[3] = { note_batch[1], note_batch[2], '\0' }; _dst[phrase++] = (char)strtol(chunk, NULL, 16); note_batch += 2; } else _dst[phrase++] = *note_batch == '+' ? ' ' : *note_batch; } _dst[phrase] = '\0'; }

void close_terms(int argc, char **argv)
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
    combine_tile(data, sizeof(data), user_input);
    char _dst[32] = "greeting: ";
    strncat(_dst, data, sizeof(_dst) - strlen(_dst) - 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    close_terms(argc, argv);
    return 0;
}
