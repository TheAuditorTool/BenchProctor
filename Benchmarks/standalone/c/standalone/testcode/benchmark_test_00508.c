// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void estimate_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t detail;
    regmatch_t subject_piece[2];
    if (regcomp(&detail, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&detail, user_input, 2, subject_piece, 0) == 0 && subject_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(subject_piece[1].rm_eo - subject_piece[1].rm_so), user_input + subject_piece[1].rm_so);
        regfree(&detail);
    }
    const char *_sep = strstr(data, "://");
    if (_sep != NULL) putchar(_sep[3]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    estimate_tasks(argc, argv);
    return 0;
}
