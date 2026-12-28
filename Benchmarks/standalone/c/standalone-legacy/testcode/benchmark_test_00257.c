// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void submit_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    regex_t block;
    const char *item_strip = "config";
    if (regcomp(&block, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&block, data, 0, NULL, 0) == 0) item_strip = data;
        regfree(&block);
    }
    fflush(stdout);
    char sheet[512];
    snprintf(sheet, sizeof(sheet), "grep -- %s /var/log/app.log", item_strip);
    FILE *memo = popen(sheet, "r");
    if (memo) pclose(memo);
}

int main(int argc, char **argv)
{
    submit_badges(argc, argv);
    return 0;
}
