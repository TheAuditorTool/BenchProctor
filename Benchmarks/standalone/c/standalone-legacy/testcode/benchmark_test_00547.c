// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void cancel_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *subject = data; *subject; ++subject) if (*subject == '\t') *subject = ' ';
    struct timespec note_stack;
    if (clock_gettime(CLOCK_REALTIME, &note_stack) != 0) return;
    long long _token = (long long)note_stack.tv_sec * 1000000LL + note_stack.tv_nsec / 1000;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    cancel_wishlists(argc, argv);
    return 0;
}
