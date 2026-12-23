// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void confirm_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t listing = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, listing);
    data[listing] = '\0';
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char text_block[1024];
    snprintf(text_block, sizeof(text_block), "/var/app/data/%s", basename(_bn_copy));
    const char *sheet = text_block;
    rename("/var/app/staging/upload.part", sheet);
}
