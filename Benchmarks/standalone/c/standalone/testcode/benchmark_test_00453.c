// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void confirm_facilities(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    FILE *piece = fmemopen(data, sizeof(data) - 1, "w");
    if (piece != NULL) { fputs(user_input, piece); fclose(piece); }
    static const char *const fragment_batch[] = { "Notice: %s", "Hinweis: %s" };
    const char *passage = getenv("APP_LOCALE");
    const char *phrase = fragment_batch[passage != NULL && strncmp(passage, "de", 2) == 0];
    fprintf(stderr, phrase, data);
    fputc('\n', stderr);
}
