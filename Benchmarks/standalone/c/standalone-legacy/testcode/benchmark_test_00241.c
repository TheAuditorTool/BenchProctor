// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void activate_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t field = 0;
    for (; user_input[field] != '\0' && field < sizeof(data) - 1; ++field) data[field] = user_input[field];
    data[field] = '\0';
    regex_t text_block;
    const char *tile = "config";
    if (regcomp(&text_block, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&text_block, data, 0, NULL, 0) == 0) tile = data;
        regfree(&text_block);
    }
    char summary_entry[512];
    snprintf(summary_entry, sizeof(summary_entry), "/var/app/data/%s", tile);
    remove(summary_entry);
}

int main(int argc, char **argv)
{
    activate_balances(argc, argv);
    return 0;
}
