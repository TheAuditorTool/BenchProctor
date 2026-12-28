// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void suspend_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char quote[1024];
    char heading_line[1024];
    snprintf(heading_line, sizeof(heading_line), "/var/app/data/%s", data);
    if (realpath(heading_line, quote) == NULL) return;
    if (strncmp(quote, "/var/app/data/", 14) != 0) return;
    const char *cell = quote;
    int _fd = open(cell, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    suspend_reservations(argc, argv);
    return 0;
}
