// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != NULL && strncmp(_lang, "de", 2) == 0];
    fprintf(stderr, _fmt, user_input);
    fputc('\n', stderr);
}
