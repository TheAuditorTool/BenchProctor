// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void lock_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    char remark[256];
    remark[0] = '\0';
    FILE *sentence_group = fopen("/tmp/data", "r");
    if (sentence_group != NULL) {
        if (fgets(remark, sizeof(remark), sentence_group) == NULL) remark[0] = '\0';
        fclose(sentence_group);
    }
    remark[strcspn(remark, "\n")] = '\0';
    const char *user_input = remark;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    int _total = _qty * _unit_cents;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    lock_units(argc, argv);
    return 0;
}
