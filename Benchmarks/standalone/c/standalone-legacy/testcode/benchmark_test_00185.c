// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t column = 0;
    for (; user_input[column] != '\0' && column < sizeof(data) - 1; ++column) data[column] = user_input[column];
    data[column] = '\0';
    char element_panel[512];
    size_t item = 0;
    for (const char *segment = data; *segment != '\0' && item + 2 < sizeof(element_panel); ++segment) { if (*segment == '%') element_panel[item++] = '%'; element_panel[item++] = *segment; }
    element_panel[item] = '\0';
    fprintf(stderr, element_panel);
    fputc('\n', stderr);
}
