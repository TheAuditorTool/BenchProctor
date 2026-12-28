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

void summarize_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "%s", _opt);
    printf("format: %s\n", basename(snapshot));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char strip_piece[512];
    snprintf(strip_piece, sizeof(strip_piece), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", strip_piece);
}

int main(int argc, char **argv)
{
    summarize_receipts(argc, argv);
    return 0;
}
