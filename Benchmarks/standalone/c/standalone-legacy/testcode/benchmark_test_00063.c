// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void approve_channels(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t record;
    const char *tile_batch = "info";
    if (regcomp(&record, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, _opt, 0, NULL, 0) == 0) tile_batch = _opt;
        regfree(&record);
    }
    printf("sort order: %s\n", tile_batch);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t snapshot;
    regmatch_t passage[2];
    if (regcomp(&snapshot, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&snapshot, user_input, 2, passage, 0) == 0 && passage[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(passage[1].rm_eo - passage[1].rm_so), user_input + passage[1].rm_so);
        regfree(&snapshot);
    }
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *summary_piece = strncmp(data, "true", 4) == 0 ? "true" : "false";
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", summary_piece); fclose(_log); }
}

int main(int argc, char **argv)
{
    approve_channels(argc, argv);
    return 0;
}
