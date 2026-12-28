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

void close_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    regex_t posting;
    const char *outline_record = "config";
    if (regcomp(&posting, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting, data, 0, NULL, 0) == 0) outline_record = data;
        regfree(&posting);
    }
    fflush(stdout);
    char phrase[512];
    snprintf(phrase, sizeof(phrase), "ls -- %s", outline_record);
    system(phrase);
}

int main(int argc, char **argv)
{
    close_accounts(argc, argv);
    return 0;
}
