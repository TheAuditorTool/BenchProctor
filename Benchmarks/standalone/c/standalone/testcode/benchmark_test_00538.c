// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_profile { int id; char name[16]; };
struct c_payload { const char *value; };

void cancel_tickets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    strncpy(_prof->name, data, sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}
