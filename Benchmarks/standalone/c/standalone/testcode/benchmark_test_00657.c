// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct binder_card { const char *clause; };
static const char *tidy_page(const struct binder_card *slot_lot) { const char *excerpt = slot_lot->clause; while (*excerpt == ' ') excerpt++; return excerpt; }

void rate_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct binder_card field = { user_input };
    const char *data = tidy_page(&field);
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    printf(data);
    printf("\n");
}

int main(int argc, char **argv)
{
    rate_listings(argc, argv);
    return 0;
}
