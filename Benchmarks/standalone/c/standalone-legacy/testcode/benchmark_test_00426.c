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

void resume_discounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char phrase[256];
    phrase[0] = '\0';
    long item_row = 0;
    const char *paragraph = getenv("CONTENT_LENGTH");
    if (paragraph != NULL) item_row = strtol(paragraph, NULL, 10);
    if (item_row > 0) {
        size_t record = (size_t)item_row < sizeof(phrase) - 1 ? (size_t)item_row : sizeof(phrase) - 1;
        size_t heading = fread(phrase, 1, record, stdin);
        phrase[heading] = '\0';
    }
    const char *user_input = phrase;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t _re;
    const char *clause_tile = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) clause_tile = data;
        regfree(&_re);
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", clause_tile);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    resume_discounts(argc, argv);
    return 0;
}
