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

void price_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *heading = fopen("/etc/app/config", "r");
    if (heading != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), heading) == NULL) user_input_buf[0] = '\0';
        fclose(heading);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*summary_stack)(const char *) = c_passthrough;
    const char *data = summary_stack(user_input);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    int _total = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; _total += (int)_term; }
    printf("sum=%d\n", _total);
}
