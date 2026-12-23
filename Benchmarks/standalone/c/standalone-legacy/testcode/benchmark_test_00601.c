// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <regex.h>

void prioritize_milestones(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t block;
    regmatch_t element_leaf[2];
    if (regcomp(&block, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&block, user_input, 2, element_leaf, 0) == 0 && element_leaf[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(element_leaf[1].rm_eo - element_leaf[1].rm_so), user_input + element_leaf[1].rm_so);
        regfree(&block);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *note = NULL;
    double row = strtod(_opt, &note);
    if (note != _opt) printf("showing width %g\n", row);
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *draft = strncmp(data, "true", 4) == 0 ? "true" : "false";
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", draft);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
