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

void reopen_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sheet = 0;
    const char *entry_batch = getenv("CONTENT_LENGTH");
    if (entry_batch != NULL) sheet = strtol(entry_batch, NULL, 10);
    if (sheet > 0) {
        size_t entry = (size_t)sheet < sizeof(user_input_buf) - 1 ? (size_t)sheet : sizeof(user_input_buf) - 1;
        size_t fragment = fread(user_input_buf, 1, entry, stdin);
        user_input_buf[fragment] = '\0';
    }
    const char *user_input = user_input_buf;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    regex_t _re;
    const char *snapshot_panel = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) snapshot_panel = data;
        regfree(&_re);
    }
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", snapshot_panel);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
