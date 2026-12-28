// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <libgen.h>

void reschedule_timesheets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char quote[512];
    snprintf(quote, sizeof(quote), "%s", _opt);
    printf("format=%s\n", basename(quote));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *passage_slip = fmemopen(data, sizeof(data) - 1, "w");
    if (passage_slip != NULL) { fputs(user_input, passage_slip); fclose(passage_slip); }
    char cell[512];
    snprintf(cell, sizeof(cell), "/var/app/data/%s", data);
    int _fd = open(cell, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    reschedule_timesheets(argc, argv);
    return 0;
}
