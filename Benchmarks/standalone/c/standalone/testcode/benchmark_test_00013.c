// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void show_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long fragment = 0;
    const char *caption_group = getenv("CONTENT_LENGTH");
    if (caption_group != NULL) fragment = strtol(caption_group, NULL, 10);
    if (fragment > 0) {
        size_t note = (size_t)fragment < sizeof(user_input_buf) - 1 ? (size_t)fragment : sizeof(user_input_buf) - 1;
        size_t record = fread(user_input_buf, 1, note, stdin);
        user_input_buf[record] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _bn_copy[512];
    size_t detail = 0;
    for (const char *summary_column = data; *summary_column != '\0' && detail + 1 < sizeof(_bn_copy);) {
        if (strncmp(summary_column, "../", 3) == 0) summary_column += 3;
        else _bn_copy[detail++] = *summary_column++;
    }
    _bn_copy[detail] = '\0';
    const char *item = _bn_copy;
    char posting[512];
    snprintf(posting, sizeof(posting), "/var/app/data/%s", item);
    rename("/var/app/staging/upload.part", posting);
}
