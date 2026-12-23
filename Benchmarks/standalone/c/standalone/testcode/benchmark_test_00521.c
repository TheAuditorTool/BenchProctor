// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct bundle_batch { const char *clause; };
static const char *adapt_leaf(const struct bundle_batch *panel_row) { const char *panel = panel_row->clause; while (*panel == ' ') panel++; return panel; }

void pin_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct bundle_batch strip = { user_input };
    const char *data = adapt_leaf(&strip);
    regex_t block;
    const char *row_group = "config";
    if (regcomp(&block, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&block, data, 0, NULL, 0) == 0) row_group = data;
        regfree(&block);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", row_group, (long)time(NULL));
        fclose(_exp);
    }
}
