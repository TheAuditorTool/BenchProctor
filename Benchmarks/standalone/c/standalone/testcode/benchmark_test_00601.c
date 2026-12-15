// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *_sig = strrchr(user_input, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - user_input);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, user_input);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
