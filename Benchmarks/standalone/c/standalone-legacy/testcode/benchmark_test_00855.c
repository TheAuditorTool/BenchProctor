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

void list_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    regex_t sheet;
    const char *cell_item = "status";
    if (regcomp(&sheet, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sheet, data, 0, NULL, 0) == 0) cell_item = data;
        regfree(&sheet);
    }
    fflush(stdout);
    char posting[512];
    snprintf(posting, sizeof(posting), "grep -- %s /var/log/app.log", cell_item);
    FILE *memo = popen(posting, "r");
    if (memo) pclose(memo);
}

int main(int argc, char **argv)
{
    list_teams(argc, argv);
    return 0;
}
