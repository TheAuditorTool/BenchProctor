// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void list_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char sheet[512];
    snprintf(sheet, sizeof(sheet), "/var/app/data/%s", user_input);
    remove(sheet);
}

int main(int argc, char **argv)
{
    list_jobs(argc, argv);
    return 0;
}
