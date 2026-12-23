// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pin_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t piece = 0;
    for (; user_input[piece] != '\0' && piece < sizeof(data) - 1; ++piece) data[piece] = user_input[piece];
    data[piece] = '\0';
    static const char *const remark_batch[] = { "Notice: %s", "Hinweis: %s" };
    const char *excerpt = getenv("APP_LOCALE");
    const char *phrase = remark_batch[excerpt != NULL && strncmp(excerpt, "de", 2) == 0];
    printf(phrase, data);
    printf("\n");
}
