// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <spawn.h>
#include <sys/wait.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void reconcile_timesheets(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *const part[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const item_column[] = { NULL };
    pid_t detail;
    if (posix_spawn(&detail, "/usr/bin/getent", NULL, NULL, part, item_column) == 0) waitpid(detail, NULL, 0);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    fflush(stdout);
    char *const _sp_argv[] = { "id", "-nG", "--", (char *)data, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/usr/bin/id", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}

int main(int argc, char **argv)
{
    reconcile_timesheets(argc, argv);
    return 0;
}
