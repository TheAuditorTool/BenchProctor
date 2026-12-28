// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void list_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char _bn_copy[512];
    size_t record = 0;
    for (const char *item_lot = user_input; *item_lot != '\0' && record + 1 < sizeof(_bn_copy);) {
        if (strncmp(item_lot, "../", 3) == 0) item_lot += 3;
        else _bn_copy[record++] = *item_lot++;
    }
    _bn_copy[record] = '\0';
    const char *sheet = _bn_copy;
    char page[512];
    snprintf(page, sizeof(page), "/var/app/data/%s", sheet);
    rename("/var/app/staging/upload.part", page);
}

int main(int argc, char **argv)
{
    list_contracts(argc, argv);
    return 0;
}
