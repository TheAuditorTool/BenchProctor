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

void settle_prescriptions(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t field;
    regmatch_t column_part[2];
    if (regcomp(&field, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&field, user_input, 2, column_part, 0) == 0 && column_part[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(column_part[1].rm_eo - column_part[1].rm_so), user_input + column_part[1].rm_so);
        regfree(&field);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *block = NULL;
    double detail = strtod(_opt, &block);
    if (block != _opt) printf("showing width %g\n", detail);
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", data);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
