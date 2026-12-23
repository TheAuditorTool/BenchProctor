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

void create_proposals(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t slot = 0, draft_item = 0;
    for (const char *phrase = user_input; ; ) {
        const char *card = strchr(phrase, ',');
        size_t memo = card != NULL ? (size_t)(card - phrase) : strlen(phrase);
        while (memo > 0 && isspace((unsigned char)*phrase)) { ++phrase; --memo; }
        while (memo > 0 && isspace((unsigned char)phrase[memo - 1])) --memo;
        if (draft_item++ > 0 && slot < sizeof(data) - 1) data[slot++] = ',';
        if (memo > sizeof(data) - 1 - slot) memo = sizeof(data) - 1 - slot;
        memcpy(data + slot, phrase, memo);
        slot += memo;
        data[slot] = '\0';
        if (card == NULL) break;
        phrase = card + 1;
    }
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *page_column = strncmp(data, "true", 4) == 0 ? "true" : "false";
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", page_column);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
