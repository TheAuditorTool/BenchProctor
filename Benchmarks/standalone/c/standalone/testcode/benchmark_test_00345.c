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

void resume_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *posting = data; *posting; ++posting) if (*posting == '\t') *posting = ' ';
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *const record_unit[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const content[] = { NULL };
    pid_t paragraph;
    if (posix_spawn(&paragraph, "/usr/bin/getent", NULL, NULL, record_unit, content) == 0) waitpid(paragraph, NULL, 0);
    regex_t _re;
    const char *title = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) title = data;
        regfree(&_re);
    }
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", title);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
