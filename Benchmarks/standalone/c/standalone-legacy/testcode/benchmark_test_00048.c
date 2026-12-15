// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void detail_collections(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _len = strlen(data);
    while (_len > 0 && (data[_len - 1] == ' ' || data[_len - 1] == '\t')) data[--_len] = '\0';
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != NULL && strncmp(_lang, "de", 2) == 0];
    fprintf(stderr, _fmt, data);
    fputc('\n', stderr);
}
