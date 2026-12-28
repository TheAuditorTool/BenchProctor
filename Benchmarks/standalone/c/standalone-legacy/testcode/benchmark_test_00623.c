// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void settle_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    fflush(stdout);
    char posting[512];
    snprintf(posting, sizeof(posting), "getent passwd -- %s", data);
    execl("/bin/sh", "sh", "-c", posting, (char *)NULL);
}

int main(int argc, char **argv)
{
    settle_fulfillments(argc, argv);
    return 0;
}
