// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct journal_tile { const char *block; };
static const char *assemble_row(const struct journal_tile *section_item) { const char *panel = section_item->block; while (*panel == ' ') panel++; return panel; }

void summarize_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct journal_tile page = { user_input };
    const char *data = assemble_row(&page);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) return;
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    summarize_projects(argc, argv);
    return 0;
}
