// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct scroll_leaf { const char *quote; };
static const char *unfold_block(const struct scroll_leaf *topic_stack) { const char *listing = topic_stack->quote; while (*listing == ' ') listing++; return listing; }

void rate_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *posting = fopen("/etc/app/config", "r");
    if (posting != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), posting) == NULL) user_input_buf[0] = '\0';
        fclose(posting);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct scroll_leaf sample = { user_input };
    const char *data = unfold_block(&sample);
    const char *_sep = strstr(data, "://");
    if (_sep == NULL) return;
    putchar(_sep[3]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    rate_transfers(argc, argv);
    return 0;
}
