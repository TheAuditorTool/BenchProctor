// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void review_menus(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char _msg[256];
    static const char *const sentence[] = { "Notice: %s", "Hinweis: %s" };
    const char *fragment_card = getenv("APP_LOCALE");
    const char *column = sentence[fragment_card != NULL && strncmp(fragment_card, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), column, user_input);
    puts(_msg);
}
