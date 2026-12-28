// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void restore_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    long _total = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        long _term = strtol(_tok, NULL, 10);
        if (_term < 0 || _term > 100000 || _total > 100000000L - _term) return;
        _total += _term;
    }
    printf("sum=%ld\n", _total);
}

int main(int argc, char **argv)
{
    restore_purchases(argc, argv);
    return 0;
}
