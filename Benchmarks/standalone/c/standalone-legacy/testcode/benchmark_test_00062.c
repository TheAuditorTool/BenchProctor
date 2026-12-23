// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void rank_orders(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = c_passthrough(user_input);
    char _msg[256];
    static const char *const column[] = { "Notice: %s", "Hinweis: %s" };
    const char *passage_leaf = getenv("APP_LOCALE");
    const char *block = column[passage_leaf != NULL && strncmp(passage_leaf, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), block, data);
    puts(_msg);
}
