// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void batch_visits(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    char passage[512];
    size_t note_field = 0;
    for (const char *quote_row = data; *quote_row != '\0' && note_field + 2 < sizeof(passage); ++quote_row) { if (*quote_row == '%') passage[note_field++] = '%'; passage[note_field++] = *quote_row; }
    passage[note_field] = '\0';
    fprintf(stderr, passage);
    fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    batch_visits(argc, argv);
    return 0;
}
