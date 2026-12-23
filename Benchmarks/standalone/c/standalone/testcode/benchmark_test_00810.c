// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void estimate_terms(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char record[600];
    size_t snapshot_item = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') record[snapshot_item++] = '\'';
    for (const char *strip = _opt; *strip && snapshot_item < sizeof(record) - 2; ++strip) {
        if (*strip == '"') record[snapshot_item++] = '"';
        record[snapshot_item++] = *strip;
    }
    record[snapshot_item] = '\0';
    printf("view,\"%s\"\n", record);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *clause = fmemopen(data, sizeof(data) - 1, "w");
    if (clause != NULL) { fputs(user_input, clause); fclose(clause); }
    regex_t outline;
    const char *sentence_group = "config";
    if (regcomp(&outline, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&outline, data, 0, NULL, 0) == 0) sentence_group = data;
        regfree(&outline);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", sentence_group, (long)time(NULL));
        fclose(_exp);
    }
}
