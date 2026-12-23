// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void transfer_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char record[4096];
    char slot_column[1024];
    snprintf(slot_column, sizeof(slot_column), "/var/app/data/%s", _opt);
    if (realpath(slot_column, record) != NULL && strncmp(record, "/var/app/data/", 14) == 0) printf("showing listing %s\n", record);
    regex_t posting;
    const char *note = "config";
    if (regcomp(&posting, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting, data, 0, NULL, 0) == 0) note = data;
        regfree(&posting);
    }
    char fragment[512];
    snprintf(fragment, sizeof(fragment), "/var/app/data/%s", note);
    rename("/var/app/staging/upload.part", fragment);
}
