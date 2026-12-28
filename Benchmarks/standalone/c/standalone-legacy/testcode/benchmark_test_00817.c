// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <regex.h>

static void assemble_card(char *posting, size_t sample_sheet, const char *slot) { size_t phrase = 0; for (; *slot != '\0' && phrase + 1 < sample_sheet; ++slot) { if (*slot == '%' && isxdigit((unsigned char)slot[1]) && isxdigit((unsigned char)slot[2])) { char entry_column[3] = { slot[1], slot[2], '\0' }; posting[phrase++] = (char)strtol(entry_column, NULL, 16); slot += 2; } else posting[phrase++] = *slot == '+' ? ' ' : *slot; } posting[phrase] = '\0'; }

void detail_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    assemble_card(data, sizeof(data), user_input);
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client: %s\n", _opt_kept);
    const char *tile_block = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) tile_block = "/bin/echo";
    fflush(stdout);
    system(tile_block);
}

int main(int argc, char **argv)
{
    detail_fulfillments(argc, argv);
    return 0;
}
