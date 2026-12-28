// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char excerpt[512];
    size_t content_unit = 0;
    for (const char *outline = user_input; *outline != '\0' && content_unit + 2 < sizeof(excerpt); ++outline) { if (*outline == '%') excerpt[content_unit++] = '%'; excerpt[content_unit++] = *outline; }
    excerpt[content_unit] = '\0';
    printf(excerpt);
    printf("\n");
}

int main(int argc, char **argv)
{
    prioritize_projects(argc, argv);
    return 0;
}
