// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_customers(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char sheet[512];
    size_t snapshot_strip = 0;
    for (const char *excerpt = user_input; *excerpt != '\0' && snapshot_strip + 2 < sizeof(sheet); ++excerpt) { if (*excerpt == '%') sheet[snapshot_strip++] = '%'; sheet[snapshot_strip++] = *excerpt; }
    sheet[snapshot_strip] = '\0';
    printf(sheet);
    printf("\n");
}
