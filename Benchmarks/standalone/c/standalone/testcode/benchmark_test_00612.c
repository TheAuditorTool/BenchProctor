// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void list_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t sample_slip;
    const char *quote_stack = "config";
    if (regcomp(&sample_slip, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sample_slip, data, 0, NULL, 0) == 0) quote_stack = data;
        regfree(&sample_slip);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", quote_stack, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    list_orders(argc, argv);
    return 0;
}
