// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void confirm_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("locale=%s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *record_unit = fmemopen(data, sizeof(data) - 1, "w");
    if (record_unit != NULL) { fputs(user_input, record_unit); fclose(record_unit); }
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *quote = realloc(_buf, 8 + strlen(data));
    if (quote == NULL) { free(_buf); return; }
    _buf = quote;
    _head = _buf;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
