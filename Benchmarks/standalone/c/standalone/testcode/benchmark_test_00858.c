// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_payload { const char *value; };

void resume_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    struct tm _when;
    memset(&_when, 0, sizeof(_when));
    const char *_rest = strptime(data, "%Y-%m-%d", &_when);
    if (_rest != NULL) fputs(_rest, stdout);
    putchar('\n');
}
