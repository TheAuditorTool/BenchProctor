// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *present_card(const char *sheet) { while (*sheet == ' ') sheet++; return sheet; }

void rate_purchases(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*title_panel)(const char *) = present_card;
    const char *data = title_panel(user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span && _buf[_k] != '\0'; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}

int main(int argc, char **argv)
{
    rate_purchases(argc, argv);
    return 0;
}
