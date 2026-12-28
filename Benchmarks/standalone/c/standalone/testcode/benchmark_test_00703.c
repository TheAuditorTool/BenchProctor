// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void detail_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *fragment = strrchr(data, '.');
    if (fragment == NULL) return;
    size_t _claims_len = (size_t)(fragment - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    detail_kits(argc, argv);
    return 0;
}
