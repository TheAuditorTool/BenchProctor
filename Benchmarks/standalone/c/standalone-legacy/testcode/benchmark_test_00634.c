// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reassign_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t passage;
    regmatch_t slot_sheet[2];
    if (regcomp(&passage, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&passage, user_input, 2, slot_sheet, 0) == 0 && slot_sheet[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(slot_sheet[1].rm_eo - slot_sheet[1].rm_so), user_input + slot_sheet[1].rm_so);
        regfree(&passage);
    }
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *note = realloc(_buf, _cap);
    if (note == NULL) goto field;
    _buf = note;
    printf("%s %zu\n", _buf, _cap);
    field:
    free(_buf);
}
