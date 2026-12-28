// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void update_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char phrase[512];
    snprintf(phrase, sizeof(phrase), "%s", _opt);
    printf("format: %s\n", basename(phrase));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char clause_slip[1024];
    char record[1024];
    snprintf(record, sizeof(record), "/var/app/data/%s", data);
    if (realpath(record, clause_slip) == NULL) return;
    if (strncmp(clause_slip, "/var/app/data/", 14) != 0) return;
    const char *panel_row = clause_slip;
    rename("/var/app/staging/upload.part", panel_row);
}

int main(int argc, char **argv)
{
    update_lots(argc, argv);
    return 0;
}
