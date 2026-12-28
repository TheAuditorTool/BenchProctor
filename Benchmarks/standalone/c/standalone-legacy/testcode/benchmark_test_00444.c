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

static void collect_batch(char *block, size_t draft_page, const char *memo) { size_t posting = 0; for (; *memo != '\0' && posting + 1 < draft_page; ++memo) { if (*memo == '%' && isxdigit((unsigned char)memo[1]) && isxdigit((unsigned char)memo[2])) { char element[3] = { memo[1], memo[2], '\0' }; block[posting++] = (char)strtol(element, NULL, 16); memo += 2; } else block[posting++] = *memo == '+' ? ' ' : *memo; } block[posting] = '\0'; }

void lock_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    collect_batch(data, sizeof(data), user_input);
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client: %s\n", _opt_kept);
    fflush(stdout);
    char notice_entry[512];
    snprintf(notice_entry, sizeof(notice_entry), "ls -- %s", data);
    system(notice_entry);
}

int main(int argc, char **argv)
{
    lock_lots(argc, argv);
    return 0;
}
