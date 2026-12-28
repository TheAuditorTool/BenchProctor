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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void merge_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char *const slot[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const extent_row[] = { NULL };
    pid_t posting;
    if (posix_spawn(&posting, "/usr/bin/getent", NULL, NULL, slot, extent_row) == 0) waitpid(posting, NULL, 0);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", data);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    merge_receipts(argc, argv);
    return 0;
}
