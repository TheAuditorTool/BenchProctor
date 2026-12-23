// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *settle_page(const char *snapshot) { while (*snapshot == ' ') snapshot++; return snapshot; }

void schedule_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*sheet_slip)(const char *) = settle_page;
    const char *data = sheet_slip(user_input);
    struct tm _when;
    memset(&_when, 0, sizeof(_when));
    const char *_rest = strptime(data, "%Y-%m-%d", &_when);
    if (_rest == NULL) return;
    fputs(_rest, stdout);
    putchar('\n');
}
