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
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char notice[512];
    size_t detail_unit = 0;
    for (const char *entry_tile = user_input; *entry_tile != '\0' && detail_unit + 2 < sizeof(notice); ++entry_tile) { if (*entry_tile == '%') notice[detail_unit++] = '%'; notice[detail_unit++] = *entry_tile; }
    notice[detail_unit] = '\0';
    printf(notice);
    printf("\n");
}

int main(int argc, char **argv)
{
    archive_menus(argc, argv);
    return 0;
}
