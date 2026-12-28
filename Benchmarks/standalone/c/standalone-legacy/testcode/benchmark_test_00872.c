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

void assign_forecasts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    regex_t block;
    const char *cell_leaf = "config";
    if (regcomp(&block, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&block, data, 0, NULL, 0) == 0) cell_leaf = data;
        regfree(&block);
    }
    fflush(stdout);
    char slot[512];
    snprintf(slot, sizeof(slot), "ls -- %s", cell_leaf);
    system(slot);
}

int main(int argc, char **argv)
{
    assign_forecasts(argc, argv);
    return 0;
}
