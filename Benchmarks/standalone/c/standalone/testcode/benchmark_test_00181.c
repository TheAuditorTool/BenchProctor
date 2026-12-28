// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void restore_tours(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    char slot_piece[512];
    size_t panel_page = 0;
    for (const char *block_extent = user_input; *block_extent != '\0' && panel_page + 2 < sizeof(slot_piece); ++block_extent) { if (*block_extent == '%') slot_piece[panel_page++] = '%'; slot_piece[panel_page++] = *block_extent; }
    slot_piece[panel_page] = '\0';
    fprintf(stderr, slot_piece);
    fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    restore_tours(argc, argv);
    return 0;
}
