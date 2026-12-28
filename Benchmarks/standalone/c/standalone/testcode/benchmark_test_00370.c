// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_balances(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *clause = data; *clause; ++clause) if (*clause == '\t') *clause = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing locale %s\n", _opt_text);
        free(_opt_text);
    }
    int segment_entry = snprintf(NULL, 0, "user=%s", data);
    if (segment_entry < 0) return;
    char *_dst = malloc((size_t)segment_entry + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    summarize_balances(argc, argv);
    return 0;
}
