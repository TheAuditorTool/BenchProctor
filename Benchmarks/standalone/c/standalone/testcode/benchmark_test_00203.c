// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

struct folio_record { const char *slot; };

void show_balances(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *part_entry = NULL;
    double memo = strtod(_opt, &part_entry);
    if (part_entry != _opt) printf("showing page size %g\n", memo);
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct folio_record phrase;
    phrase.slot = user_input;
    const char *data = phrase.slot;
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", data);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
