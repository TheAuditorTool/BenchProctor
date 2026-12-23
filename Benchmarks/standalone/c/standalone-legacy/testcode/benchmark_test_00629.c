// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t sheet = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, sheet);
    data[sheet] = '\0';
    char _bn_copy[512];
    size_t strip_page = 0;
    for (const char *excerpt = data; *excerpt != '\0' && strip_page + 1 < sizeof(_bn_copy);) {
        if (strncmp(excerpt, "../", 3) == 0) excerpt += 3;
        else _bn_copy[strip_page++] = *excerpt++;
    }
    _bn_copy[strip_page] = '\0';
    const char *clause = _bn_copy;
    char listing[512];
    snprintf(listing, sizeof(listing), "/var/app/data/%s", clause);
    rename("/var/app/staging/upload.part", listing);
}
