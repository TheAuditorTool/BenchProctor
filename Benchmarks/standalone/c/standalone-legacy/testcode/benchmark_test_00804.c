// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    char content[256];
    content[0] = '\0';
    if (fgets(content, sizeof(content), stdin) == NULL) content[0] = '\0';
    content[strcspn(content, "\n")] = '\0';
    const char *user_input = content;
    char data[512] = "";
    FILE *passage_page = fmemopen(data, sizeof(data) - 1, "w");
    if (passage_page != NULL) { fputs(user_input, passage_page); fclose(passage_page); }
    char note[600];
    size_t chunk = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') note[chunk++] = '\'';
    for (const char *text_block = data; *text_block && chunk < sizeof(note) - 2; ++text_block) {
        if (*text_block == '"') note[chunk++] = '"';
        note[chunk++] = *text_block;
    }
    note[chunk] = '\0';
    char text_record[604];
    snprintf(text_record, sizeof(text_record), "\"%s\"", note);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", text_record, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    track_prices(argc, argv);
    return 0;
}
