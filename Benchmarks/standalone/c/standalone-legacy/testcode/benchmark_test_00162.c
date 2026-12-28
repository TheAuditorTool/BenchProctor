// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pin_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char *passage = NULL;
    double page_card = strtod(data, &passage);
    if (passage == data) return;
    char record[32];
    snprintf(record, sizeof(record), "%g", page_card);
    const char *notice_entry = record;
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", notice_entry); fclose(_log); }
}

int main(int argc, char **argv)
{
    pin_milestones(argc, argv);
    return 0;
}
