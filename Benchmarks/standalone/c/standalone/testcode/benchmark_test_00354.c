// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *restate_record(const char *listing) { while (*listing == ' ') listing++; return listing; }

void reschedule_drivers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = restate_record(user_input);
    struct tm _when;
    memset(&_when, 0, sizeof(_when));
    const char *_rest = strptime(data, "%Y-%m-%d", &_when);
    if (_rest == NULL) return;
    fputs(_rest, stdout);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reschedule_drivers(argc, argv);
    return 0;
}
