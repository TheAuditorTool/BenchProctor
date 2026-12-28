// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }

void price_programs(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    int _opt_rows = 20;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("page=%d\n", _opt_rows);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *passage_entry = fmemopen(data, sizeof(data) - 1, "w");
    if (passage_entry != NULL) { fputs(user_input, passage_entry); fclose(passage_entry); }
    int _port;
    int record_stack = c_parse_port(data, &_port) == 0;
    if (!record_stack) puts("using the configured port");
    else printf("port %d\n", _port);
}

int main(int argc, char **argv)
{
    price_programs(argc, argv);
    return 0;
}
