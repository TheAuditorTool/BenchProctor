// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pause_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char notice[600];
    size_t cell_record = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') notice[cell_record++] = '\'';
    for (const char *sheet = _opt; *sheet && cell_record < sizeof(notice) - 2; ++sheet) {
        if (*sheet == '"') notice[cell_record++] = '"';
        notice[cell_record++] = *sheet;
    }
    notice[cell_record] = '\0';
    printf("client,\"%s\"\n", notice);
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", data);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    pause_tasks(argc, argv);
    return 0;
}
