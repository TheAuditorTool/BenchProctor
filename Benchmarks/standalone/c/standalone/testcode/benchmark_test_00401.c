// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *recast_column(const char *content) { while (*content == ' ') content++; return content; }

void suspend_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("format: %s\n", _opt_text);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = recast_column(user_input);
    char _dst[32] = "greeting: ";
    strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    suspend_plans(argc, argv);
    return 0;
}
