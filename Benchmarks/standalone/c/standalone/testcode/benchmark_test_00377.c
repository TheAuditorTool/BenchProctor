// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void cancel_surveys(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *text = fopen("/tmp/data", "r");
    if (text != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), text) == NULL) user_input_buf[0] = '\0';
        fclose(text);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    regex_t _re;
    const char *strip_leaf = "status";
    if (regcomp(&_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) strip_leaf = data;
        regfree(&_re);
    }
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "ls -- %s", strip_leaf);
    system(excerpt);
}

int main(int argc, char **argv)
{
    cancel_surveys(argc, argv);
    return 0;
}
