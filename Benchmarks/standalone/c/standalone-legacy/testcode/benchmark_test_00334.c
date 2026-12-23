// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *settle_slip(const char *cell) { while (*cell == ' ') cell++; return cell; }

void estimate_proposals(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing region %s\n", _opt_text);
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = settle_slip(user_input);
    static const char summary_group[] = "greeting: ";
    char *_dst = malloc(sizeof(summary_group) + strlen(data));
    if (_dst == NULL) return;
    memcpy(_dst, summary_group, sizeof(summary_group));
    strcat(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}
