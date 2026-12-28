// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void merge_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char extent[256];
    extent[0] = '\0';
    long element_batch = 0;
    const char *note = getenv("CONTENT_LENGTH");
    if (note != NULL) element_batch = strtol(note, NULL, 10);
    if (element_batch > 0) {
        size_t row = (size_t)element_batch < sizeof(extent) - 1 ? (size_t)element_batch : sizeof(extent) - 1;
        size_t listing = fread(extent, 1, row, stdin);
        extent[listing] = '\0';
    }
    const char *user_input = extent;
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", user_input);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    merge_dispatches(argc, argv);
    return 0;
}
