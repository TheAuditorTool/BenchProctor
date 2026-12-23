// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void merge_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char fragment[1024];
    char card_item[1024];
    snprintf(card_item, sizeof(card_item), "/var/app/data/%s", data);
    if (realpath(card_item, fragment) == NULL) return;
    if (strncmp(fragment, "/var/app/data/", 14) != 0) return;
    const char *item = fragment;
    FILE *_f = fopen(item, "w");
    if (_f) fclose(_f);
}
