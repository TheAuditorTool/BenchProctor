// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void cancel_agreements(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long part = 0;
    const char *summary_column = getenv("CONTENT_LENGTH");
    if (summary_column != NULL) part = strtol(summary_column, NULL, 10);
    if (part > 0) {
        size_t row = (size_t)part < sizeof(user_input_buf) - 1 ? (size_t)part : sizeof(user_input_buf) - 1;
        size_t fragment = fread(user_input_buf, 1, row, stdin);
        user_input_buf[fragment] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t _re;
    const char *detail = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) detail = data;
        regfree(&_re);
    }
    fflush(stdout);
    char panel_record[512];
    snprintf(panel_record, sizeof(panel_record), "getent passwd -- %s", detail);
    execl("/bin/sh", "sh", "-c", panel_record, (char *)NULL);
}

int main(int argc, char **argv)
{
    cancel_agreements(argc, argv);
    return 0;
}
