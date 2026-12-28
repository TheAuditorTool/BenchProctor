// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void detail_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *row = fopen("/tmp/data", "r");
    if (row != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), row) == NULL) user_input_buf[0] = '\0';
        fclose(row);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    char phrase_extent[512];
    snprintf(phrase_extent, sizeof(phrase_extent), "ls -- %s", data);
    system(phrase_extent);
}

int main(int argc, char **argv)
{
    detail_customers(argc, argv);
    return 0;
}
