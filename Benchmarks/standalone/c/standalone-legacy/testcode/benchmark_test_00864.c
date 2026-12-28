// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void close_credits(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*title)(const char *) = c_passthrough;
    const char *data = title(user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("region=%s\n", _opt_text);
    char _dst[16];
    strcpy(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    close_credits(argc, argv);
    return 0;
}
