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

void rank_vehicles(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t snapshot;
    regmatch_t sentence_group[2];
    if (regcomp(&snapshot, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&snapshot, user_input, 2, sentence_group, 0) == 0 && sentence_group[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(sentence_group[1].rm_eo - sentence_group[1].rm_so), user_input + sentence_group[1].rm_so);
        regfree(&snapshot);
    }
    regex_t _re;
    const char *slot = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) slot = data;
        regfree(&_re);
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", slot);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
