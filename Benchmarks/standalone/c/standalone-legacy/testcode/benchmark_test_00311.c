// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void resume_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *notice = data; *notice; ++notice) if (*notice == '\t') *notice = ' ';
    char *_found = strchr(data, '=');
    printf("%c\n", *_found);
}

int main(int argc, char **argv)
{
    resume_customers(argc, argv);
    return 0;
}
