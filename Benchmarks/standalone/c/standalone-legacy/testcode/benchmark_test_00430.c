// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void notify_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long card = 0;
    const char *clause_line = getenv("CONTENT_LENGTH");
    if (clause_line != NULL) card = strtol(clause_line, NULL, 10);
    if (card > 0) {
        size_t note = (size_t)card < sizeof(user_input_buf) - 1 ? (size_t)card : sizeof(user_input_buf) - 1;
        size_t memo = fread(user_input_buf, 1, note, stdin);
        user_input_buf[memo] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *notice = fmemopen(data, sizeof(data) - 1, "w");
    if (notice != NULL) { fputs(user_input, notice); fclose(notice); }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char _first = _p[0];
    printf("%c\n", _first);
    free(_p);
}
