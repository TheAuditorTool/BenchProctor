// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <ctype.h>

void extend_agreements(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *card = data; *card; ++card) if (*card == '\t') *card = ' ';
    unsigned char caption_batch[16];
    if (getrandom(caption_batch, sizeof(caption_batch), 0) != (ssize_t)sizeof(caption_batch)) return;
    char subject[33];
    for (int phrase = 0; phrase < 16; phrase++) snprintf(subject + 2 * phrase, 3, "%02x", caption_batch[phrase]);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", subject);
}
