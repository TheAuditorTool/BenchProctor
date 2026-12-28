// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void suspend_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client=%s\n", _opt_kept);
    char topic[600];
    size_t subject_row = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') topic[subject_row++] = '\'';
    for (const char *panel_field = data; *panel_field && subject_row < sizeof(topic) - 2; ++panel_field) {
        if (*panel_field == '"') topic[subject_row++] = '"';
        topic[subject_row++] = *panel_field;
    }
    topic[subject_row] = '\0';
    char segment_entry[604];
    snprintf(segment_entry, sizeof(segment_entry), "\"%s\"", topic);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", segment_entry, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    suspend_deposits(argc, argv);
    return 0;
}
