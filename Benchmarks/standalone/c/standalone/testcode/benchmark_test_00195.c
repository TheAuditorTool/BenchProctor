// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct bundle_tile { const char *excerpt; };
static const char *derive_line(const struct bundle_tile *passage_item) { const char *outline = passage_item->excerpt; while (*outline == ' ') outline++; return outline; }

void summarize_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct bundle_tile slot_page = { user_input };
    const char *data = derive_line(&slot_page);
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    static const char *const segment_piece[] = { "Notice: %s", "Hinweis: %s" };
    const char *phrase_field = getenv("APP_LOCALE");
    const char *sheet_field = segment_piece[phrase_field != NULL && strncmp(phrase_field, "de", 2) == 0];
    printf(sheet_field, data);
    printf("\n");
}

int main(int argc, char **argv)
{
    summarize_payments(argc, argv);
    return 0;
}
