// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void unlock_parcels(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    const char *subject = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("sort order=%s\n", subject);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", data);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    unlock_parcels(argc, argv);
    return 0;
}
