// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>
#include <regex.h>

void detail_fleets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t row;
    regmatch_t element_block[2];
    if (regcomp(&row, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&row, user_input, 2, element_block, 0) == 0 && element_block[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(element_block[1].rm_eo - element_block[1].rm_so), user_input + element_block[1].rm_so);
        regfree(&row);
    }
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}

int main(int argc, char **argv)
{
    detail_fleets(argc, argv);
    return 0;
}
