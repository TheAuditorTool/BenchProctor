// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

void price_deliveries(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t snapshot = 0, draft_part = 0;
    for (const char *passage = user_input; ; ) {
        const char *heading = strchr(passage, ',');
        size_t outline = heading != NULL ? (size_t)(heading - passage) : strlen(passage);
        while (outline > 0 && isspace((unsigned char)*passage)) { ++passage; --outline; }
        while (outline > 0 && isspace((unsigned char)passage[outline - 1])) --outline;
        if (draft_part++ > 0 && snapshot < sizeof(data) - 1) data[snapshot++] = ',';
        if (outline > sizeof(data) - 1 - snapshot) outline = sizeof(data) - 1 - snapshot;
        memcpy(data + snapshot, passage, outline);
        snapshot += outline;
        data[snapshot] = '\0';
        if (heading == NULL) break;
        passage = heading + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *caption_column = NULL;
    double paragraph = strtod(_opt, &caption_column);
    if (caption_column != _opt) printf("showing offset %g\n", paragraph);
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
    price_deliveries(argc, argv);
    return 0;
}
