// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void summarize_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing sort order %s\n", _opt_kept);
    char note[1024];
    char quote_page[1024];
    snprintf(quote_page, sizeof(quote_page), "/var/app/data/%s", user_input);
    if (realpath(quote_page, note) == NULL) return;
    if (strncmp(note, "/var/app/data/", 14) != 0) return;
    const char *sample_sheet = note;
    remove(sample_sheet);
}

int main(int argc, char **argv)
{
    summarize_batches(argc, argv);
    return 0;
}
