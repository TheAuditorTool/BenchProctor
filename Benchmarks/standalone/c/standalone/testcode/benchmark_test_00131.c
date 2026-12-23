// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_departments(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *sheet = data; *sheet; ++sheet) if (*sheet == '\t') *sheet = ' ';
    fprintf(stderr, "%s", data);
    fputc('\n', stderr);
}
