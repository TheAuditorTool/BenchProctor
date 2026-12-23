// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void price_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t clause;
    regmatch_t topic_batch[2];
    if (regcomp(&clause, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&clause, user_input, 2, topic_batch, 0) == 0 && topic_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(topic_batch[1].rm_eo - topic_batch[1].rm_so), user_input + topic_batch[1].rm_so);
        regfree(&clause);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}
