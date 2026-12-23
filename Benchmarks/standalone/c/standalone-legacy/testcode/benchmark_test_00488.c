// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reconcile_forecasts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t subject = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, subject);
    data[subject] = '\0';
    const char *_sep = strstr(data, "://");
    if (_sep == NULL) return;
    putchar(_sep[3]);
    putchar('\n');
}
