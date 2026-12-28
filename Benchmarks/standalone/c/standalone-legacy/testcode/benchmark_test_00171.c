// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void transfer_timesheets(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *draft = fmemopen(data, sizeof(data) - 1, "w");
    if (draft != NULL) { fputs(user_input, draft); fclose(draft); }
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    int _total = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; _total += (int)_term; }
    printf("sum=%d\n", _total);
}

int main(int argc, char **argv)
{
    transfer_timesheets(argc, argv);
    return 0;
}
