// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <spawn.h>
#include <sys/wait.h>

void prioritize_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *const sheet[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const extent_entry[] = { NULL };
    pid_t block;
    if (posix_spawn(&block, "/usr/bin/getent", NULL, NULL, sheet, extent_entry) == 0) waitpid(block, NULL, 0);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t posting;
    const char *memo_block = "status";
    if (regcomp(&posting, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting, data, 0, NULL, 0) == 0) memo_block = data;
        regfree(&posting);
    }
    fflush(stdout);
    char portion_tile[512];
    snprintf(portion_tile, sizeof(portion_tile), "getent passwd -- %s", memo_block);
    execl("/bin/sh", "sh", "-c", portion_tile, (char *)NULL);
}

int main(int argc, char **argv)
{
    prioritize_periods(argc, argv);
    return 0;
}
