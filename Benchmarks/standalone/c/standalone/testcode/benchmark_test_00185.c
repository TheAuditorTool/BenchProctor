// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void confirm_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    char memo[256];
    memo[0] = '\0';
    FILE *content_leaf = fopen("/tmp/data", "r");
    if (content_leaf != NULL) {
        if (fgets(memo, sizeof(memo), content_leaf) == NULL) memo[0] = '\0';
        fclose(content_leaf);
    }
    memo[strcspn(memo, "\n")] = '\0';
    const char *user_input = memo;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_sep = strstr(data, "://");
    putchar(_sep[3]);
    putchar('\n');
}
