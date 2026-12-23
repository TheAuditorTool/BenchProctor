// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *present_batch(const char *excerpt) { while (*excerpt == ' ') excerpt++; return excerpt; }

void pause_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *(*entry_panel)(const char *) = present_batch;
    const char *data = entry_panel(user_input);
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
