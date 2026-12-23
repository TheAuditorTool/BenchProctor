// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *recast_entry(const char *element) { while (*element == ' ') element++; return element; }

void pause_tenants(int argc, char **argv)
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
    const char *data = recast_entry(user_input);
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t subject_card = strlen(data);
    memcpy(_dst, data, subject_card + 1);
    printf("%s\n", _dst);
    free(_dst);
}
