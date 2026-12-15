// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void unlock_dispatches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    static const char *const _notices[] = { "Notice: %s", "Hinweis: %s" };
    const char *_lang = getenv("APP_LOCALE");
    const char *_fmt = _notices[_lang != NULL && strncmp(_lang, "de", 2) == 0];
    printf(_fmt, data);
    printf("\n");
}
