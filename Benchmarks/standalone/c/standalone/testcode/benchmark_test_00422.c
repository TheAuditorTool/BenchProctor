// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_payload { const char *value; };

void plan_payouts(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    char _name[16] = "";
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}
