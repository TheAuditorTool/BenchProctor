// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_store_note(char *_note) { printf("stored %s\n", _note); free(_note); }
#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void restore_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("format=%s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _len = strlen(data);
    while (_len > 0 && (data[_len - 1] == ' ' || data[_len - 1] == '\t')) data[--_len] = '\0';
    char *_note = malloc(strlen(data) + 1);
    if (_note == NULL) return;
    strcpy(_note, data);
    c_store_note(_note);
    _note = NULL;
    free(_note);
}

int main(int argc, char **argv)
{
    restore_carriers(argc, argv);
    return 0;
}
