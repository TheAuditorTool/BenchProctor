// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pause_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    static const char *const panel[] = { "Notice: %s", "Hinweis: %s" };
    const char *item_card = getenv("APP_LOCALE");
    const char *note_column = panel[item_card != NULL && strncmp(item_card, "de", 2) == 0];
    fprintf(stderr, note_column, data);
    fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    pause_periods(argc, argv);
    return 0;
}
