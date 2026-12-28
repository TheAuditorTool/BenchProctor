// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct chronicle_piece { const char *notice; };
static const char *arrange_panel(const struct chronicle_piece *block_group) { const char *remark = block_group->notice; while (*remark == ' ') remark++; return remark; }

void track_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char topic[600];
    size_t record = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') topic[record++] = '\'';
    for (const char *extent_piece = _opt; *extent_piece && record < sizeof(topic) - 2; ++extent_piece) {
        if (*extent_piece == '"') topic[record++] = '"';
        topic[record++] = *extent_piece;
    }
    topic[record] = '\0';
    printf("listing,\"%s\"\n", topic);
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    struct chronicle_piece sheet = { user_input };
    const char *data = arrange_panel(&sheet);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    track_programs(argc, argv);
    return 0;
}
