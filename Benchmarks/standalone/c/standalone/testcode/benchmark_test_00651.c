// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct album_piece { const char *sheet; };

void extend_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("locale=%s\n", _opt_kept);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct album_piece topic_part;
    topic_part.sheet = user_input;
    const char *data = topic_part.sheet;
    regex_t section;
    const char *record = "config";
    if (regcomp(&section, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&section, data, 0, NULL, 0) == 0) record = data;
        regfree(&section);
    }
    char page[512];
    snprintf(page, sizeof(page), "/var/app/data/%s", record);
    remove(page);
}

int main(int argc, char **argv)
{
    extend_memberships(argc, argv);
    return 0;
}
