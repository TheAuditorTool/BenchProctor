// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void update_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t _re;
    const char *excerpt = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) excerpt = data;
        regfree(&_re);
    }
    fflush(stdout);
    char detail_line[512];
    snprintf(detail_line, sizeof(detail_line), "grep -- %s /var/log/app.log", excerpt);
    FILE *sentence_record = popen(detail_line, "r");
    if (sentence_record) pclose(sentence_record);
}

int main(int argc, char **argv)
{
    update_payments(argc, argv);
    return 0;
}
