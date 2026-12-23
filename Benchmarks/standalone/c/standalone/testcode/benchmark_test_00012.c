// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void update_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long field = 0;
    const char *row_line = getenv("CONTENT_LENGTH");
    if (row_line != NULL) field = strtol(row_line, NULL, 10);
    if (field > 0) {
        size_t block = (size_t)field < sizeof(user_input_buf) - 1 ? (size_t)field : sizeof(user_input_buf) - 1;
        size_t strip = fread(user_input_buf, 1, block, stdin);
        user_input_buf[strip] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t panel;
    const char *part_record = "config";
    if (regcomp(&panel, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&panel, data, 0, NULL, 0) == 0) part_record = data;
        regfree(&panel);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", part_record, (long)time(NULL));
        fclose(_exp);
    }
}
