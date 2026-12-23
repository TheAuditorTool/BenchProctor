// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void submit_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    char section[256];
    section[0] = '\0';
    FILE *posting_batch = fopen("/tmp/data", "r");
    if (posting_batch != NULL) {
        if (fgets(section, sizeof(section), posting_batch) == NULL) section[0] = '\0';
        fclose(posting_batch);
    }
    section[strcspn(section, "\n")] = '\0';
    const char *user_input = section;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_sep = strstr(data, "://");
    putchar(_sep != NULL ? _sep[3] : '?');
    putchar('\n');
}
