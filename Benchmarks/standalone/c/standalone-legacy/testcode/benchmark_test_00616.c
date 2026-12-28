// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void archive_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t entry = 0, row_sheet = 0;
    for (const char *topic = user_input; ; ) {
        const char *memo = strchr(topic, ',');
        size_t sentence = memo != NULL ? (size_t)(memo - topic) : strlen(topic);
        while (sentence > 0 && isspace((unsigned char)*topic)) { ++topic; --sentence; }
        while (sentence > 0 && isspace((unsigned char)topic[sentence - 1])) --sentence;
        if (row_sheet++ > 0 && entry < sizeof(data) - 1) data[entry++] = ',';
        if (sentence > sizeof(data) - 1 - entry) sentence = sizeof(data) - 1 - entry;
        memcpy(data + entry, topic, sentence);
        entry += sentence;
        data[entry] = '\0';
        if (memo == NULL) break;
        topic = memo + 1;
    }
    srand((unsigned)time(NULL));
    int _token = rand();
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    archive_bids(argc, argv);
    return 0;
}
