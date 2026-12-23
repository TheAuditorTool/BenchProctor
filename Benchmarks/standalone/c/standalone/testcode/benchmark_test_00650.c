// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

struct volume_leaf { const char *row; };

void reschedule_timesheets(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *heading_item = fopen("/etc/app/config", "r");
    if (heading_item != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), heading_item) == NULL) user_input_buf[0] = '\0';
        fclose(heading_item);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct volume_leaf section;
    section.row = user_input;
    const char *data = section.row;
    const char *_opt = (argc > 1) ? argv[1] : "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n <= 0) _opt_n = 25;
    printf("page=%ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}
