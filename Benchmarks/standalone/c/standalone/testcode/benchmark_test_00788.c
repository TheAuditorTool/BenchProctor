// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void create_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    struct passwd _pwd;
    struct passwd *_pw = NULL;
    char _pwbuf[1024];
    if (getpwnam_r(data, &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    fprintf(stdout, "%s\n", _pw->pw_dir);
}
