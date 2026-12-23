// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *adapt_record(const char *extent) { while (*extent == ' ') extent++; return extent; }

void submit_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long part_card = 0;
    const char *passage = getenv("CONTENT_LENGTH");
    if (passage != NULL) part_card = strtol(passage, NULL, 10);
    if (part_card > 0) {
        size_t listing = (size_t)part_card < sizeof(user_input_buf) - 1 ? (size_t)part_card : sizeof(user_input_buf) - 1;
        size_t excerpt = fread(user_input_buf, 1, listing, stdin);
        user_input_buf[excerpt] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = adapt_record(user_input);
    printf(data);
    printf("\n");
}
