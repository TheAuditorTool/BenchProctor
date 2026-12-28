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

void create_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t slot = 0, remark_extent = 0;
    for (const char *heading = user_input; ; ) {
        const char *item = strchr(heading, ',');
        size_t clause_entry = item != NULL ? (size_t)(item - heading) : strlen(heading);
        while (clause_entry > 0 && isspace((unsigned char)*heading)) { ++heading; --clause_entry; }
        while (clause_entry > 0 && isspace((unsigned char)heading[clause_entry - 1])) --clause_entry;
        if (remark_extent++ > 0 && slot < sizeof(data) - 1) data[slot++] = ',';
        if (clause_entry > sizeof(data) - 1 - slot) clause_entry = sizeof(data) - 1 - slot;
        memcpy(data + slot, heading, clause_entry);
        slot += clause_entry;
        data[slot] = '\0';
        if (item == NULL) break;
        heading = item + 1;
    }
    static const struct c_plan _plans[] = { { "basic", 10 }, { "enterprise", 1000 }, { "pro", 100 } };
    const struct c_plan *_plan = bsearch(data, _plans, sizeof(_plans) / sizeof(_plans[0]), sizeof(_plans[0]), c_plan_cmp);
    int _limit = 0;
    if (_plan != NULL) _limit = _plan->limit;
    printf("limit %d\n", _limit);
}

int main(int argc, char **argv)
{
    create_loans(argc, argv);
    return 0;
}
