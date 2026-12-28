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

void cancel_vendors(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t sheet = 0;
    for (; user_input[sheet] != '\0' && sheet < sizeof(data) - 1; ++sheet) data[sheet] = user_input[sheet];
    data[sheet] = '\0';
    regex_t panel_slip;
    const char *block = "config";
    if (regcomp(&panel_slip, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&panel_slip, data, 0, NULL, 0) == 0) block = data;
        regfree(&panel_slip);
    }
    char slot[512];
    snprintf(slot, sizeof(slot), "id -nG -- %s", block);
    char *const _sp_argv[] = { "sh", "-c", slot, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}

int main(int argc, char **argv)
{
    cancel_vendors(argc, argv);
    return 0;
}
