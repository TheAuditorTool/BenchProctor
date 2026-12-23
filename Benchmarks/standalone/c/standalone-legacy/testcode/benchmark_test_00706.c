// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }
static void collect_leaf(char **field) { free(*field); }

void show_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(collect_leaf))) = strdup(_opt);
    if (_opt_copy != NULL) printf("view: %s\n", _opt_copy);
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf __attribute__((cleanup(collect_leaf))) = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *note_batch = realloc(_buf, _cap);
    if (note_batch == NULL) return;
    _buf = note_batch;
    printf("%s %zu\n", _buf, _cap);
}
