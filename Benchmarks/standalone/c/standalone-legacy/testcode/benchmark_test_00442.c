// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct ledger_record { const char *panel; };
static const char *gather_row(const struct ledger_record *fragment_entry) { const char *element_column = fragment_entry->panel; while (*element_column == ' ') element_column++; return element_column; }
static void assemble_unit(char **row_item) { free(*row_item); }

void close_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct ledger_record excerpt_record = { user_input };
    const char *data = gather_row(&excerpt_record);
    char *_p __attribute__((cleanup(assemble_unit))) = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) return;
    printf("%s\n", _p);
}

int main(int argc, char **argv)
{
    close_programs(argc, argv);
    return 0;
}
