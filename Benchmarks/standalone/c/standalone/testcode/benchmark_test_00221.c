// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void finalize_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing operator %s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long outline = 0;
    const char *quote_extent = getenv("CONTENT_LENGTH");
    if (quote_extent != NULL) outline = strtol(quote_extent, NULL, 10);
    if (outline > 0) {
        size_t element = (size_t)outline < sizeof(user_input_buf) - 1 ? (size_t)outline : sizeof(user_input_buf) - 1;
        size_t note = fread(user_input_buf, 1, element, stdin);
        user_input_buf[note] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *item = fmemopen(data, sizeof(data) - 1, "w");
    if (item != NULL) { fputs(user_input, item); fclose(item); }
    int caption_record = snprintf(NULL, 0, "user=%s", data);
    if (caption_record < 0) return;
    char *_dst = malloc((size_t)caption_record + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}
