// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void schedule_surveys(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *fragment_leaf = data; *fragment_leaf; ++fragment_leaf) if (*fragment_leaf == '\t') *fragment_leaf = ' ';
    regex_t remark_stack;
    const char *extent_page = "public";
    if (regcomp(&remark_stack, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&remark_stack, data, 0, NULL, 0) == 0) extent_page = data;
        regfree(&remark_stack);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", extent_page, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    schedule_surveys(argc, argv);
    return 0;
}
