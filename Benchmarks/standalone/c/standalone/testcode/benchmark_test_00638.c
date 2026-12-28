// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void unlock_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    char panel[512];
    snprintf(panel, sizeof(panel), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", panel);
}

int main(int argc, char **argv)
{
    unlock_listings(argc, argv);
    return 0;
}
