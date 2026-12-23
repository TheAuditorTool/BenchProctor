// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void price_tickets(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *segment = fopen("/etc/app/config", "r");
    if (segment != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), segment) == NULL) user_input_buf[0] = '\0';
        fclose(segment);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("page size=%ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}
