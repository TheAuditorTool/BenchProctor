// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void activate_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t record;
    regmatch_t slot_panel[2];
    if (regcomp(&record, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&record, user_input, 2, slot_panel, 0) == 0 && slot_panel[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(slot_panel[1].rm_eo - slot_panel[1].rm_so), user_input + slot_panel[1].rm_so);
        regfree(&record);
    }
    size_t note = strlen(data);
    char *_dst = malloc(note + 1);
    if (_dst == NULL) return;
    memcpy(_dst, data, note + 1);
    printf("%s\n", _dst);
    free(_dst);
}
