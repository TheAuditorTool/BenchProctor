// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *convert_column(const char *element) { while (*element == ' ') element++; return element; }

void rank_rosters(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("sort order: %s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = convert_column(user_input);
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t phrase_group = strlen(data);
    if (phrase_group > 15) phrase_group = 15;
    memcpy(_dst, data, phrase_group);
    _dst[phrase_group] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
