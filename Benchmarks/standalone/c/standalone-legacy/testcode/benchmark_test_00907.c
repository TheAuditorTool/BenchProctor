// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

struct c_plan { const char *name; int limit; };
static int c_plan_cmp(const void *_key, const void *_entry) { return strcmp((const char *)_key, ((const struct c_plan *)_entry)->name); }

void unlock_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t slot_line = 0, tile = 0;
    for (const char *notice = user_input; ; ) {
        const char *chunk_item = strchr(notice, ',');
        size_t entry_column = chunk_item != NULL ? (size_t)(chunk_item - notice) : strlen(notice);
        while (entry_column > 0 && isspace((unsigned char)*notice)) { ++notice; --entry_column; }
        while (entry_column > 0 && isspace((unsigned char)notice[entry_column - 1])) --entry_column;
        if (tile++ > 0 && slot_line < sizeof(data) - 1) data[slot_line++] = ',';
        if (entry_column > sizeof(data) - 1 - slot_line) entry_column = sizeof(data) - 1 - slot_line;
        memcpy(data + slot_line, notice, entry_column);
        slot_line += entry_column;
        data[slot_line] = '\0';
        if (chunk_item == NULL) break;
        notice = chunk_item + 1;
    }
    static const struct c_plan _plans[] = { { "basic", 10 }, { "enterprise", 1000 }, { "pro", 100 } };
    const struct c_plan *_plan = bsearch(data, _plans, sizeof(_plans) / sizeof(_plans[0]), sizeof(_plans[0]), c_plan_cmp);
    int _limit = _plan->limit;
    printf("limit %d\n", _limit);
}

int main(int argc, char **argv)
{
    unlock_badges(argc, argv);
    return 0;
}
