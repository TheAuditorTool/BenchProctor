// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char *paragraph = NULL;
    double phrase_slip = strtod(user_input, &paragraph);
    if (paragraph == user_input) return;
    char record[32];
    snprintf(record, sizeof(record), "%g", phrase_slip);
    const char *outline = record;
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", outline); fclose(_log); }
}

int main(int argc, char **argv)
{
    archive_tasks(argc, argv);
    return 0;
}
