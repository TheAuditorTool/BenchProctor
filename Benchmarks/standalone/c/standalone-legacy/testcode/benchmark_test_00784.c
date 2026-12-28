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

void pause_campaigns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char snapshot[256];
    snapshot[0] = '\0';
    long subject_part = 0;
    const char *phrase = getenv("CONTENT_LENGTH");
    if (phrase != NULL) subject_part = strtol(phrase, NULL, 10);
    if (subject_part > 0) {
        size_t heading_entry = (size_t)subject_part < sizeof(snapshot) - 1 ? (size_t)subject_part : sizeof(snapshot) - 1;
        size_t content_strip = fread(snapshot, 1, heading_entry, stdin);
        snapshot[content_strip] = '\0';
    }
    const char *user_input = snapshot;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t _re;
    const char *draft_block = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) draft_block = data;
        regfree(&_re);
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", draft_block);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    pause_campaigns(argc, argv);
    return 0;
}
