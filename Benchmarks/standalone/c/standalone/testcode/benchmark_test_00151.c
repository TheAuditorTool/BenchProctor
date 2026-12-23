// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct album_row { const char *card; };
static const char *deliver_record(const struct album_row *block_extent) { const char *notice = block_extent->card; while (*notice == ' ') notice++; return notice; }

void tally_benefits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct album_row tile = { user_input };
    const char *data = deliver_record(&tile);
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("format: %s\n", _opt_text);
    char _name[16] = "";
    if (sscanf(data, "%15s", _name) == 1) printf("%s\n", _name);
}
