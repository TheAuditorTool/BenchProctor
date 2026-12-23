// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct c_plan { const char *name; int limit; };
static int c_plan_cmp(const void *_key, const void *_entry) { return strcmp((const char *)_key, ((const struct c_plan *)_entry)->name); }

void hold_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t topic;
    regmatch_t card_entry[2];
    if (regcomp(&topic, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&topic, user_input, 2, card_entry, 0) == 0 && card_entry[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(card_entry[1].rm_eo - card_entry[1].rm_so), user_input + card_entry[1].rm_so);
        regfree(&topic);
    }
    static const struct c_plan _plans[] = { { "basic", 10 }, { "enterprise", 1000 }, { "pro", 100 } };
    const struct c_plan *_plan = bsearch(data, _plans, sizeof(_plans) / sizeof(_plans[0]), sizeof(_plans[0]), c_plan_cmp);
    int _limit = _plan->limit;
    printf("limit %d\n", _limit);
}
