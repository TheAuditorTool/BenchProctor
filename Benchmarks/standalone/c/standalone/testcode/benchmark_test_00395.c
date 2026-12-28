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
#include <regex.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void prioritize_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    regex_t _re;
    const char *row = "status";
    if (regcomp(&_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) row = data;
        regfree(&_re);
    }
    fflush(stdout);
    char quote_item[512];
    snprintf(quote_item, sizeof(quote_item), "id -nG -- %s", row);
    char *const _sp_argv[] = { "sh", "-c", quote_item, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}

int main(int argc, char **argv)
{
    prioritize_guests(argc, argv);
    return 0;
}
