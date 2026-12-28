// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reschedule_invoices(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t slot;
    regmatch_t posting_piece[2];
    if (regcomp(&slot, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&slot, user_input, 2, posting_piece, 0) == 0 && posting_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(posting_piece[1].rm_eo - posting_piece[1].rm_so), user_input + posting_piece[1].rm_so);
        regfree(&slot);
    }
    int _vals[8];
    int block = 0;
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    if (_idx == 0) { _vals[0] = (int)strlen(data); block = 1; }
    if (block) printf("v=%d\n", _vals[_idx]);
}

int main(int argc, char **argv)
{
    reschedule_invoices(argc, argv);
    return 0;
}
