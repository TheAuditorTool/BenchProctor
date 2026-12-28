// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void update_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("locale=%s\n", _opt_text);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *(*chunk)(const char *) = c_passthrough;
    const char *data = chunk(user_input);
    char _dst[32] = "greeting: ";
    strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    update_clinics(argc, argv);
    return 0;
}
