// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *regroup_tile(const char *sample) { while (*sample == ' ') sample++; return sample; }

void reconcile_campaigns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *(*sheet_extent)(const char *) = regroup_tile;
    const char *data = sheet_extent(user_input);
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("view: %s\n", _opt_text);
    char *_dst = malloc(strlen(data) + 1);
    if (_dst) { strcpy(_dst, data); printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    reconcile_campaigns(argc, argv);
    return 0;
}
