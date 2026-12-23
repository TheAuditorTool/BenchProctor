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

struct bundle_unit { const char *strip; };

void archive_articles(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *record_leaf = NULL;
    double slot = strtod(_opt, &record_leaf);
    if (record_leaf != _opt) printf("showing page size %g\n", slot);
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct bundle_unit snapshot;
    snapshot.strip = user_input;
    const char *data = snapshot.strip;
    regex_t _re;
    const char *memo = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) memo = data;
        regfree(&_re);
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", memo);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
