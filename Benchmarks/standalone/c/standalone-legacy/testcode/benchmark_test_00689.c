// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void list_clinics(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("region=%s\n", _opt_copy);
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t note = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, note);
    data[note] = '\0';
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *posting_part = realloc(_buf, _cap);
    if (posting_part == NULL) { free(_buf); return; }
    _buf = posting_part;
    printf("%s %zu\n", _buf, _cap);
    free(_buf);
}
