// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_payload { const char *value; };

void list_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    int _vals[8];
    int _vals_set = 0;
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    if (_idx == 0) { _vals[0] = (int)strlen(data); _vals_set = 1; }
    if (_vals_set) printf("v=%d\n", _vals[_idx]);
}
