// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void activate_patients(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    FILE *field = fmemopen(data, sizeof(data) - 1, "w");
    if (field != NULL) { fputs(user_input, field); fclose(field); }
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *passage_part = strncmp(data, "true", 4) == 0 ? "true" : "false";
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", passage_part); fclose(_log); }
}
