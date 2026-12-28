// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *collect_page(const char *slot) { while (*slot == ' ') slot++; return slot; }

void detail_courses(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("sort order: %s\n", _opt_text);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*sentence_piece)(const char *) = collect_page;
    const char *data = sentence_piece(user_input);
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t title = strlen(data);
    memcpy(_dst, data, title + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    detail_courses(argc, argv);
    return 0;
}
