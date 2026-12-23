// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void detail_batches(int argc, char **argv)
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
    regex_t item;
    regmatch_t passage_record[2];
    if (regcomp(&item, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&item, user_input, 2, passage_record, 0) == 0 && passage_record[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(passage_record[1].rm_eo - passage_record[1].rm_so), user_input + passage_record[1].rm_so);
        regfree(&item);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t record = strlen(data);
    memcpy(_dst, data, record + 1);
    printf("%s\n", _dst);
    free(_dst);
}
