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

void activate_tasks(int argc, char **argv)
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
    const char *element_line = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) element_line = "/bin/echo";
    fflush(stdout);
    char *const _sp_argv[] = { (char *)element_line, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, element_line, NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}
