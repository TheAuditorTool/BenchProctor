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

void submit_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *const slot[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const block_leaf[] = { NULL };
    pid_t sheet;
    if (posix_spawn(&sheet, "/usr/bin/getent", NULL, NULL, slot, block_leaf) == 0) waitpid(sheet, NULL, 0);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    fflush(stdout);
    char block[512];
    snprintf(block, sizeof(block), "getent passwd -- %s", data);
    execl("/bin/sh", "sh", "-c", block, (char *)NULL);
}

int main(int argc, char **argv)
{
    submit_branches(argc, argv);
    return 0;
}
