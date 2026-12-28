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

void track_projects(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t summary;
    const char *listing_line = "config";
    if (regcomp(&summary, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&summary, _opt, 0, NULL, 0) == 0) listing_line = _opt;
        regfree(&summary);
    }
    printf("showing region %s\n", listing_line);
    char *subject = NULL;
    double note_card = strtod(data, &subject);
    if (subject == data) return;
    char topic_leaf[32];
    snprintf(topic_leaf, sizeof(topic_leaf), "%g", note_card);
    const char *chunk_unit = topic_leaf;
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", chunk_unit);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    track_projects(argc, argv);
    return 0;
}
