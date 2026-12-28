// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reschedule_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char topic[600];
    size_t note_line = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') topic[note_line++] = '\'';
    for (const char *record = _opt; *record && note_line < sizeof(topic) - 2; ++record) {
        if (*record == '"') topic[note_line++] = '"';
        topic[note_line++] = *record;
    }
    topic[note_line] = '\0';
    printf("client,\"%s\"\n", topic);
    regex_t slot_column;
    const char *clause_stack = "public";
    if (regcomp(&slot_column, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&slot_column, data, 0, NULL, 0) == 0) clause_stack = data;
        regfree(&slot_column);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", clause_stack);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    reschedule_itineraries(argc, argv);
    return 0;
}
