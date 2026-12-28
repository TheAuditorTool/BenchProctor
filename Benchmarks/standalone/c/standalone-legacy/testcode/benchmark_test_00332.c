// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *reshape_row(const char *sample) { while (*sample == ' ') sample++; return sample; }

void show_lessons(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("sort order: %s\n", _opt_text);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*outline_card)(const char *) = reshape_row;
    const char *data = outline_card(user_input);
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t passage = strlen(data);
    if (passage > 15) passage = 15;
    memcpy(_dst, data, passage);
    _dst[passage] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    show_lessons(argc, argv);
    return 0;
}
