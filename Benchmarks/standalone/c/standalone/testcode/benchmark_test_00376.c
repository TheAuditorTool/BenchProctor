// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void list_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *sentence = fopen("/etc/app/config", "r");
    if (sentence != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), sentence) == NULL) user_input_buf[0] = '\0';
        fclose(sentence);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*remark_batch)(const char *) = c_passthrough;
    const char *data = remark_batch(user_input);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    long long entry = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; entry += _term; if (entry < INT_MIN || entry > INT_MAX) return; }
    int _total = (int)entry;
    printf("sum=%d\n", _total);
}
