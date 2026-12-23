// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char item[4096];
    char strip_slip[1024];
    snprintf(strip_slip, sizeof(strip_slip), "/var/app/data/%s", _opt);
    if (realpath(strip_slip, item) != NULL && strncmp(item, "/var/app/data/", 14) == 0) printf("showing listing %s\n", item);
    char record[512];
    snprintf(record, sizeof(record), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", record);
}
