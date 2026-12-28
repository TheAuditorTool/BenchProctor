// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void price_rentals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t field = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, field);
    data[field] = '\0';
    regex_t field_leaf;
    const char *entry = "config";
    if (regcomp(&field_leaf, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&field_leaf, data, 0, NULL, 0) == 0) entry = data;
        regfree(&field_leaf);
    }
    char field_column[512];
    snprintf(field_column, sizeof(field_column), "/var/app/data/%s", entry);
    rename("/var/app/staging/upload.part", field_column);
}

int main(int argc, char **argv)
{
    price_rentals(argc, argv);
    return 0;
}
