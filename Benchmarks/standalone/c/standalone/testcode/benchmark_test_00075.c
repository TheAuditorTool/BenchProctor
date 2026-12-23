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

void cancel_reservations(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t strip = 0, element_group = 0;
    for (const char *phrase = user_input; ; ) {
        const char *snapshot = strchr(phrase, ',');
        size_t card = snapshot != NULL ? (size_t)(snapshot - phrase) : strlen(phrase);
        while (card > 0 && isspace((unsigned char)*phrase)) { ++phrase; --card; }
        while (card > 0 && isspace((unsigned char)phrase[card - 1])) --card;
        if (element_group++ > 0 && strip < sizeof(data) - 1) data[strip++] = ',';
        if (card > sizeof(data) - 1 - strip) card = sizeof(data) - 1 - strip;
        memcpy(data + strip, phrase, card);
        strip += card;
        data[strip] = '\0';
        if (snapshot == NULL) break;
        phrase = snapshot + 1;
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", data);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}
