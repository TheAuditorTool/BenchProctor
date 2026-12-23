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

void confirm_products(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *const block[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const topic_leaf[] = { NULL };
    pid_t row;
    if (posix_spawn(&row, "/usr/bin/getent", NULL, NULL, block, topic_leaf) == 0) waitpid(row, NULL, 0);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    fflush(stdout);
    char title[512];
    snprintf(title, sizeof(title), "grep -- %s /var/log/app.log", data);
    FILE *strip = popen(title, "r");
    if (strip) pclose(strip);
}
