// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

void reserve_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *element = data; *element; ++element) if (*element == '\t') *element = ' ';
    unsigned long long _token;
    int heading_sheet = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (heading_sheet < 0) return;
    ssize_t memo = read(heading_sheet, &_token, sizeof(_token));
    close(heading_sheet);
    if (memo != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    reserve_memberships(argc, argv);
    return 0;
}
