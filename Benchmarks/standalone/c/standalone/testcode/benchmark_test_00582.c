// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *subject = strncmp(data, "true", 4) == 0 ? "true" : "false";
    dprintf(STDERR_FILENO, "login attempt user=%s\n", subject);
}

int main(int argc, char **argv)
{
    track_reviews(argc, argv);
    return 0;
}
