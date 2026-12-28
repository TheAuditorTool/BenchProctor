// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_payload { const char *value; };

void schedule_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    int _same = memcmp(_buf, _expected, _span) == 0;
    printf("%s\n", _same ? "match" : "differ");
}

int main(int argc, char **argv)
{
    schedule_segments(argc, argv);
    return 0;
}
