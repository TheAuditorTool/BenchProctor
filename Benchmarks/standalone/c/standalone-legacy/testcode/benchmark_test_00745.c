// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void approve_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    if (strlen(data) < 32 - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
    free(_dst);
}
