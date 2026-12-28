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

void reschedule_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 3) ? argv[3] : "";
    const char *record = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("format: %s\n", record);
    regex_t _re;
    const char *entry_field = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) entry_field = data;
        regfree(&_re);
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", entry_field);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    reschedule_forecasts(argc, argv);
    return 0;
}
