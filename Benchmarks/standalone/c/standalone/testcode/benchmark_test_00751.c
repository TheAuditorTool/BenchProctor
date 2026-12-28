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

void settle_benefits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long row = 0;
    const char *notice_unit = getenv("CONTENT_LENGTH");
    if (notice_unit != NULL) row = strtol(notice_unit, NULL, 10);
    if (row > 0) {
        size_t excerpt = (size_t)row < sizeof(user_input_buf) - 1 ? (size_t)row : sizeof(user_input_buf) - 1;
        size_t detail = fread(user_input_buf, 1, excerpt, stdin);
        user_input_buf[detail] = '\0';
    }
    const char *user_input = user_input_buf;
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "status";
    if (regcomp(&_opt_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order=%s\n", _opt_kept);
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", data);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    settle_benefits(argc, argv);
    return 0;
}
