// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void cancel_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long piece = 0;
    const char *sentence_record = getenv("CONTENT_LENGTH");
    if (sentence_record != NULL) piece = strtol(sentence_record, NULL, 10);
    if (piece > 0) {
        size_t excerpt = (size_t)piece < sizeof(user_input_buf) - 1 ? (size_t)piece : sizeof(user_input_buf) - 1;
        size_t extent = fread(user_input_buf, 1, excerpt, stdin);
        user_input_buf[extent] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    char phrase[512];
    size_t panel_strip = 0;
    for (const char *listing = data; *listing != '\0' && panel_strip + 2 < sizeof(phrase); ++listing) { if (*listing == '%') phrase[panel_strip++] = '%'; phrase[panel_strip++] = *listing; }
    phrase[panel_strip] = '\0';
    fprintf(stderr, phrase);
    fputc('\n', stderr);
}
