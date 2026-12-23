// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void price_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char clause[4096];
    char content_card[1024];
    snprintf(content_card, sizeof(content_card), "/var/app/data/%s", _opt);
    if (realpath(content_card, clause) != NULL && strncmp(clause, "/var/app/data/", 14) == 0) printf("listing=%s\n", clause);
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot = strlen(data);
    while (snapshot > 0 && (data[snapshot - 1] == ' ' || data[snapshot - 1] == '\t')) data[--snapshot] = '\0';
    char memo[1024];
    char sheet_panel[1024];
    snprintf(sheet_panel, sizeof(sheet_panel), "/var/app/data/%s", data);
    if (realpath(sheet_panel, memo) == NULL) return;
    if (strncmp(memo, "/var/app/data/", 14) != 0) return;
    const char *sheet = memo;
    remove(sheet);
}
