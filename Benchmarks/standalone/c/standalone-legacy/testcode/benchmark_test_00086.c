// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void show_payouts(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _bn_copy[512];
    size_t excerpt = 0;
    for (const char *element_item = data; *element_item != '\0' && excerpt + 1 < sizeof(_bn_copy);) {
        if (strncmp(element_item, "../", 3) == 0) element_item += 3;
        else _bn_copy[excerpt++] = *element_item++;
    }
    _bn_copy[excerpt] = '\0';
    const char *snapshot = _bn_copy;
    char sheet[512];
    snprintf(sheet, sizeof(sheet), "/var/app/data/%s", snapshot);
    FILE *_f = fopen(sheet, "w");
    if (_f) fclose(_f);
}
