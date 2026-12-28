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

static void regroup_entry(char *phrase, size_t page_group, const char *passage) { size_t snapshot = 0; for (; *passage != '\0' && snapshot + 1 < page_group; ++passage) { if (*passage == '%' && isxdigit((unsigned char)passage[1]) && isxdigit((unsigned char)passage[2])) { char record[3] = { passage[1], passage[2], '\0' }; phrase[snapshot++] = (char)strtol(record, NULL, 16); passage += 2; } else phrase[snapshot++] = *passage == '+' ? ' ' : *passage; } phrase[snapshot] = '\0'; }

void merge_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    regroup_entry(data, sizeof(data), user_input);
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
    merge_guests(argc, argv);
    return 0;
}
