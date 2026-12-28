// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reconcile_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t quote;
    regmatch_t chunk_stack[2];
    if (regcomp(&quote, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&quote, user_input, 2, chunk_stack, 0) == 0 && chunk_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(chunk_stack[1].rm_eo - chunk_stack[1].rm_so), user_input + chunk_stack[1].rm_so);
        regfree(&quote);
    }
    const char *_sep = strstr(data, "://");
    putchar(_sep[3]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reconcile_contracts(argc, argv);
    return 0;
}
