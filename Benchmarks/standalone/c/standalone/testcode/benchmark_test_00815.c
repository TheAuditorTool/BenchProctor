// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void settle_surveys(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n <= sizeof(_opt_codes)) fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t draft = 0;
    for (; user_input[draft] != '\0' && draft < sizeof(data) - 1; ++draft) data[draft] = user_input[draft];
    data[draft] = '\0';
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span && _buf[_k] != '\0'; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}

int main(int argc, char **argv)
{
    settle_surveys(argc, argv);
    return 0;
}
