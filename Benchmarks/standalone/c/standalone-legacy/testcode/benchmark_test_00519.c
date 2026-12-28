// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void activate_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t cell = 0;
    for (; user_input[cell] != '\0' && cell < sizeof(data) - 1; ++cell) data[cell] = user_input[cell];
    data[cell] = '\0';
    regex_t entry_leaf;
    const char *tile = "config";
    if (regcomp(&entry_leaf, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&entry_leaf, data, 0, NULL, 0) == 0) tile = data;
        regfree(&entry_leaf);
    }
    char page_card[512];
    snprintf(page_card, sizeof(page_card), "/var/app/data/%s", tile);
    FILE *_f = fopen(page_card, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    activate_packages(argc, argv);
    return 0;
}
