// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *tidy_piece(const char *posting) { while (*posting == ' ') posting++; return posting; }

void resume_budgets(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = tidy_piece(user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("locale: %s\n", _opt_text);
    char _dst[16];
    size_t entry_row = strlen(data);
    memcpy(_dst, data, entry_row + 1);
    printf("%s\n", _dst);
}
