// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void approve_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *subject = data; *subject; ++subject) if (*subject == '\t') *subject = ' ';
    struct timespec remark_sheet;
    if (clock_gettime(CLOCK_REALTIME, &remark_sheet) != 0) return;
    long long card = (long long)remark_sheet.tv_sec * 1000000LL + remark_sheet.tv_nsec / 1000;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %lld\n", card);
}
