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

void reschedule_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char *const element[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const paragraph_lot[] = { NULL };
    pid_t memo;
    if (posix_spawn(&memo, "/usr/bin/getent", NULL, NULL, element, paragraph_lot) == 0) waitpid(memo, NULL, 0);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    const char *phrase = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) phrase = "/bin/echo";
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "%s\n", phrase);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    reschedule_proposals(argc, argv);
    return 0;
}
