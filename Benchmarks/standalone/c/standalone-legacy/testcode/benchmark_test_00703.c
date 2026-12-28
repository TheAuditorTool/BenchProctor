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

void resume_appointments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t block = 0;
    for (; user_input[block] != '\0' && block < sizeof(data) - 1; ++block) data[block] = user_input[block];
    data[block] = '\0';
    const char *paragraph_batch = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) paragraph_batch = "/bin/echo";
    char *const _sp_argv[] = { (char *)paragraph_batch, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, paragraph_batch, NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}

int main(int argc, char **argv)
{
    resume_appointments(argc, argv);
    return 0;
}
