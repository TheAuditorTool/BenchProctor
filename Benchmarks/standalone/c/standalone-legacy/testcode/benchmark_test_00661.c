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

void transfer_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t element = 0, detail_lot = 0;
    for (const char *subject = user_input; ; ) {
        const char *memo = strchr(subject, ',');
        size_t sentence = memo != NULL ? (size_t)(memo - subject) : strlen(subject);
        while (sentence > 0 && isspace((unsigned char)*subject)) { ++subject; --sentence; }
        while (sentence > 0 && isspace((unsigned char)subject[sentence - 1])) --sentence;
        if (detail_lot++ > 0 && element < sizeof(data) - 1) data[element++] = ',';
        if (sentence > sizeof(data) - 1 - element) sentence = sizeof(data) - 1 - element;
        memcpy(data + element, subject, sentence);
        element += sentence;
        data[element] = '\0';
        if (memo == NULL) break;
        subject = memo + 1;
    }
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    transfer_rosters(argc, argv);
    return 0;
}
