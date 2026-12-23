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

void estimate_registrations(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *const sheet[] = { "getent", "group", "--", (char *)_opt, NULL };
    char *const entry_column[] = { NULL };
    pid_t entry;
    if (posix_spawn(&entry, "/usr/bin/getent", NULL, NULL, sheet, entry_column) == 0) waitpid(entry, NULL, 0);
    regex_t _re;
    const char *record = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) record = data;
        regfree(&_re);
    }
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", record);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
