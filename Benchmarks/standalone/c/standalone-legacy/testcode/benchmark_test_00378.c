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

void prioritize_benefits(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *const element[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const page_group[] = { NULL };
    pid_t topic;
    if (posix_spawn(&topic, "/usr/bin/getent", NULL, NULL, element, page_group) == 0) waitpid(topic, NULL, 0);
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", data);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
