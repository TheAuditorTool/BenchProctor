// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_menus(int argc, char **argv)
{
    char heading[256];
    heading[0] = '\0';
    if (fgets(heading, sizeof(heading), stdin) == NULL) heading[0] = '\0';
    heading[strcspn(heading, "\n")] = '\0';
    const char *user_input = heading;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t sheet_batch = strlen(data);
    while (sheet_batch > 0 && (data[sheet_batch - 1] == ' ' || data[sheet_batch - 1] == '\t')) data[--sheet_batch] = '\0';
    const char *_opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    printf(data);
    printf("\n");
}
