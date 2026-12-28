// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("listing: %s\n", _opt_text);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *chunk = data; *chunk; ++chunk) if (*chunk == '\t') *chunk = ' ';
    int entry_panel = snprintf(NULL, 0, "user=%s", data);
    if (entry_panel < 0) return;
    char *_dst = malloc((size_t)entry_panel + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    summarize_shifts(argc, argv);
    return 0;
}
