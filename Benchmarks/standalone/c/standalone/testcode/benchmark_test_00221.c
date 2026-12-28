// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct volume_block { const char *quote; };
static const char *deliver_tile(const struct volume_block *fragment_lot) { const char *listing = fragment_lot->quote; while (*listing == ' ') listing++; return listing; }

void tally_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *chunk = fopen("/etc/app/config", "r");
    if (chunk != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), chunk) == NULL) user_input_buf[0] = '\0';
        fclose(chunk);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct volume_block sample = { user_input };
    const char *data = deliver_tile(&sample);
    const char *_sep = strstr(data, "://");
    putchar(_sep[3]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    tally_accounts(argc, argv);
    return 0;
}
