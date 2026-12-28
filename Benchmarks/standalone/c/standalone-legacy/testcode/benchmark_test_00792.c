// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void finalize_budgets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("showing offset %.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(user_input, NULL, 10);
    if (_span > sizeof(_buf)) return;
    fwrite(_buf, 1, _span, stdout);
    putchar('\n');
}

int main(int argc, char **argv)
{
    finalize_budgets(argc, argv);
    return 0;
}
