// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *prepare_entry(const char *sample) { while (*sample == ' ') sample++; return sample; }

void summarize_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("page=%.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = prepare_entry(user_input);
    char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    int _same = memcmp(_buf, _expected, _span) == 0;
    printf("%s\n", _same ? "match" : "differ");
}

int main(int argc, char **argv)
{
    summarize_guests(argc, argv);
    return 0;
}
