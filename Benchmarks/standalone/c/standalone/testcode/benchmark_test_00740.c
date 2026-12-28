// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void create_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", user_input);
    char sheet[1024];
    snprintf(sheet, sizeof(sheet), "/var/app/data/%s", basename(_bn_copy));
    const char *remark_unit = sheet;
    remove(remark_unit);
}

int main(int argc, char **argv)
{
    create_subscriptions(argc, argv);
    return 0;
}
