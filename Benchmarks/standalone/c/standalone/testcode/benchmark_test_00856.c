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

void detail_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t paragraph = 0;
    for (; user_input[paragraph] != '\0' && paragraph < sizeof(data) - 1; ++paragraph) data[paragraph] = user_input[paragraph];
    data[paragraph] = '\0';
    regex_t _re;
    const char *segment_group = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) segment_group = data;
        regfree(&_re);
    }
    fflush(stdout);
    char strip[512];
    snprintf(strip, sizeof(strip), "id -nG -- %s", segment_group);
    char *const _sp_argv[] = { "sh", "-c", strip, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}
