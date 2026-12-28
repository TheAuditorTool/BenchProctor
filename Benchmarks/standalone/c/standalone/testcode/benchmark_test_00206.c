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

void activate_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    regex_t _re;
    const char *excerpt = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) excerpt = data;
        regfree(&_re);
    }
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", excerpt);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    activate_estimates(argc, argv);
    return 0;
}
