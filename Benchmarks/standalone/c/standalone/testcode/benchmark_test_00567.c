// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_promotions(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("showing offset %d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *title = fopen("/tmp/data", "r");
    if (title != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), title) == NULL) user_input_buf[0] = '\0';
        fclose(title);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *fragment_slip = data; *fragment_slip; ++fragment_slip) if (*fragment_slip == '\t') *fragment_slip = ' ';
    int _last_digit;
    for (size_t _ci = 0; data[_ci] != '\0'; ++_ci) if (data[_ci] >= '0' && data[_ci] <= '9') _last_digit = data[_ci] - '0';
    printf("last digit %d\n", _last_digit);
}
