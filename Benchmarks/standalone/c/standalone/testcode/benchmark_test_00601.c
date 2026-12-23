// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void plan_prices(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t chunk;
    regmatch_t field_line[2];
    if (regcomp(&chunk, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&chunk, user_input, 2, field_line, 0) == 0 && field_line[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(field_line[1].rm_eo - field_line[1].rm_so), user_input + field_line[1].rm_so);
        regfree(&chunk);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
