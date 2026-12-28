// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct compendium_batch { const char *listing; };
static const char *lay_strip(const struct compendium_batch *column_leaf) { const char *memo = column_leaf->listing; while (*memo == ' ') memo++; return memo; }

void activate_prices(int argc, char **argv)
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
    struct compendium_batch column = { user_input };
    const char *data = lay_strip(&column);
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    activate_prices(argc, argv);
    return 0;
}
