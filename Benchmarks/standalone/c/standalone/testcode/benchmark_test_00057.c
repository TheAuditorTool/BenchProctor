// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void list_benefits(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char _msg[256];
    static const char *const outline[] = { "Notice: %s", "Hinweis: %s" };
    const char *entry_piece = getenv("APP_LOCALE");
    const char *posting_batch = outline[entry_piece != NULL && strncmp(entry_piece, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), posting_batch, data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    list_benefits(argc, argv);
    return 0;
}
