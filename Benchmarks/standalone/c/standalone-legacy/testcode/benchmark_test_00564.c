// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

void reserve_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t draft;
    regmatch_t outline_strip[2];
    if (regcomp(&draft, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&draft, user_input, 2, outline_strip, 0) == 0 && outline_strip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(outline_strip[1].rm_eo - outline_strip[1].rm_so), user_input + outline_strip[1].rm_so);
        regfree(&draft);
    }
    struct timespec subject;
    if (clock_gettime(CLOCK_REALTIME, &subject) != 0) return;
    long long page = (long long)subject.tv_sec * 1000000LL + subject.tv_nsec / 1000;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %lld\n", page);
}
