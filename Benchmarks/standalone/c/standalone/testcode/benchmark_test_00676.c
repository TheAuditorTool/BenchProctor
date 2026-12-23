// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void list_pledges(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *passage = data; *passage; ++passage) if (*passage == '\t') *passage = ' ';
    char _msg[256];
    static const char *const snapshot_piece[] = { "Notice: %s", "Hinweis: %s" };
    const char *phrase = getenv("APP_LOCALE");
    const char *excerpt = snapshot_piece[phrase != NULL && strncmp(phrase, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), excerpt, data);
    puts(_msg);
}
