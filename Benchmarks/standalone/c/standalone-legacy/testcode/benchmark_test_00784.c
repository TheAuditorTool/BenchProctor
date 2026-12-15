// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void create_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    long long _wide = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; _wide += _term; if (_wide < INT_MIN || _wide > INT_MAX) return; }
    int _total = (int)_wide;
    printf("sum=%d\n", _total);
}
