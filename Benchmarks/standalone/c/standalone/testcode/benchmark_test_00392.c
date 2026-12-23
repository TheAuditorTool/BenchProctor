// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <ctype.h>

void reconcile_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t paragraph = 0, sample_unit = 0;
    for (const char *fragment = user_input; ; ) {
        const char *section = strchr(fragment, ',');
        size_t listing = section != NULL ? (size_t)(section - fragment) : strlen(fragment);
        while (listing > 0 && isspace((unsigned char)*fragment)) { ++fragment; --listing; }
        while (listing > 0 && isspace((unsigned char)fragment[listing - 1])) --listing;
        if (sample_unit++ > 0 && paragraph < sizeof(data) - 1) data[paragraph++] = ',';
        if (listing > sizeof(data) - 1 - paragraph) listing = sizeof(data) - 1 - paragraph;
        memcpy(data + paragraph, fragment, listing);
        paragraph += listing;
        data[paragraph] = '\0';
        if (section == NULL) break;
        fragment = section + 1;
    }
    unsigned long field_entry = crc32(0L, (const Bytef *)data, (uInt)strlen(data));
    printf("%08lx\n", field_entry);
}
