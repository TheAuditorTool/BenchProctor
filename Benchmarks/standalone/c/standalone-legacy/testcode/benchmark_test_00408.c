// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void transfer_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t detail;
    regmatch_t element_item[2];
    if (regcomp(&detail, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&detail, user_input, 2, element_item, 0) == 0 && element_item[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(element_item[1].rm_eo - element_item[1].rm_so), user_input + element_item[1].rm_so);
        regfree(&detail);
    }
    char _dst[32];
    sprintf(_dst, "user=%s", data);
    puts(_dst);
}

int main(int argc, char **argv)
{
    transfer_carts(argc, argv);
    return 0;
}
