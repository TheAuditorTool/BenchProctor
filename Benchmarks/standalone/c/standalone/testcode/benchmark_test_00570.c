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

void pin_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    char caption[256];
    caption[0] = '\0';
    FILE *content_record = fopen("/tmp/data", "r");
    if (content_record != NULL) {
        if (fgets(caption, sizeof(caption), content_record) == NULL) caption[0] = '\0';
        fclose(content_record);
    }
    caption[strcspn(caption, "\n")] = '\0';
    const char *user_input = caption;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    long long piece_unit = (long long)_qty * _unit_cents;
    if (piece_unit < INT_MIN || piece_unit > INT_MAX) return;
    int _total = (int)piece_unit;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    pin_balances(argc, argv);
    return 0;
}
