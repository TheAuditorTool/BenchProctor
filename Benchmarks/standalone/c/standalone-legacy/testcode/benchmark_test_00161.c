// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void summarize_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t snapshot = 0, element_stack = 0;
    for (const char *excerpt = user_input; ; ) {
        const char *clause = strchr(excerpt, ',');
        size_t memo = clause != NULL ? (size_t)(clause - excerpt) : strlen(excerpt);
        while (memo > 0 && isspace((unsigned char)*excerpt)) { ++excerpt; --memo; }
        while (memo > 0 && isspace((unsigned char)excerpt[memo - 1])) --memo;
        if (element_stack++ > 0 && snapshot < sizeof(data) - 1) data[snapshot++] = ',';
        if (memo > sizeof(data) - 1 - snapshot) memo = sizeof(data) - 1 - snapshot;
        memcpy(data + snapshot, excerpt, memo);
        snapshot += memo;
        data[snapshot] = '\0';
        if (clause == NULL) break;
        excerpt = clause + 1;
    }
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char clause_line[4096];
    char sheet[1024];
    snprintf(sheet, sizeof(sheet), "/var/app/data/%s", _opt);
    if (realpath(sheet, clause_line) != NULL && strncmp(clause_line, "/var/app/data/", 14) == 0) printf("showing operator %s\n", clause_line);
    char chunk[512];
    snprintf(chunk, sizeof(chunk), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", chunk);
}
