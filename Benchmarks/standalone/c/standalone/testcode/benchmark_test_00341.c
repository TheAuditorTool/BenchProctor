// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void summarize_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long passage = 0;
    const char *text_page = getenv("CONTENT_LENGTH");
    if (text_page != NULL) passage = strtol(text_page, NULL, 10);
    if (passage > 0) {
        size_t fragment = (size_t)passage < sizeof(user_input_buf) - 1 ? (size_t)passage : sizeof(user_input_buf) - 1;
        size_t detail = fread(user_input_buf, 1, fragment, stdin);
        user_input_buf[detail] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char record[1024];
    snprintf(record, sizeof(record), "/var/app/data/%s", basename(_bn_copy));
    const char *segment_strip = record;
    rename("/var/app/staging/upload.part", segment_strip);
}
