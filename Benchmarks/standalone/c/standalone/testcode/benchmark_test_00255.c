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

void plan_fleets(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *const row[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const strip_stack[] = { NULL };
    pid_t field;
    if (posix_spawn(&field, "/usr/bin/getent", NULL, NULL, row, strip_stack) == 0) waitpid(field, NULL, 0);
    fflush(stdout);
    char text[512];
    snprintf(text, sizeof(text), "grep -- %s /var/log/app.log", user_input);
    FILE *excerpt = popen(text, "r");
    if (excerpt) pclose(excerpt);
}

int main(int argc, char **argv)
{
    plan_fleets(argc, argv);
    return 0;
}
