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

void submit_prescriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    regex_t _re;
    const char *arg = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) arg = data;
        regfree(&_re);
    }
    char _cmd[512];
    snprintf(_cmd, sizeof(_cmd), "id -nG -- %s", arg);
    char *const _sp_argv[] = { "sh", "-c", _cmd, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}
