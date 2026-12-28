// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }

void reopen_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t page;
    regmatch_t sample_row[2];
    if (regcomp(&page, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&page, user_input, 2, sample_row, 0) == 0 && sample_row[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(sample_row[1].rm_eo - sample_row[1].rm_so), user_input + sample_row[1].rm_so);
        regfree(&page);
    }
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}

int main(int argc, char **argv)
{
    reopen_coupons(argc, argv);
    return 0;
}
