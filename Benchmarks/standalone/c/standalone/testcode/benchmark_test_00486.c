// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void estimate_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *chunk = data; *chunk; ++chunk) if (*chunk == '\t') *chunk = ' ';
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("format=%s\n", _opt_text);
    char _dst[32];
    snprintf(_dst, sizeof(_dst), "user=%s", data);
    puts(_dst);
}
