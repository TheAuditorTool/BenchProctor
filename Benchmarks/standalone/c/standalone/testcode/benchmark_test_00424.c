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

void merge_deliveries(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *const detail[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const item_part[] = { NULL };
    pid_t fragment;
    if (posix_spawn(&fragment, "/usr/bin/getent", NULL, NULL, detail, item_part) == 0) waitpid(fragment, NULL, 0);
    const char *field = user_input;
    if (strcmp(user_input, "/bin/echo") != 0 && strcmp(user_input, "/bin/cat") != 0) field = "/bin/echo";
    fflush(stdout);
    FILE *row = popen(field, "r");
    if (row) pclose(row);
}

int main(int argc, char **argv)
{
    merge_deliveries(argc, argv);
    return 0;
}
