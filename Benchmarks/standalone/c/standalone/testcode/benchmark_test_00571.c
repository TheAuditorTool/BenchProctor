// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_fleets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    int _last_digit;
    int _digit_set = 0;
    for (size_t _ci = 0; user_input[_ci] != '\0'; ++_ci) if (user_input[_ci] >= '0' && user_input[_ci] <= '9') { _last_digit = user_input[_ci] - '0'; _digit_set = 1; }
    if (_digit_set) printf("last digit %d\n", _last_digit);
}
