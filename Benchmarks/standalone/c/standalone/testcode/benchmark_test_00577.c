// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void assign_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "status";
    if (regcomp(&_opt_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing sort order %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    fflush(stdout);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "grep -- %s /var/log/app.log", data);
    FILE *caption_strip = popen(excerpt, "r");
    if (caption_strip) pclose(caption_strip);
}

int main(int argc, char **argv)
{
    assign_ratings(argc, argv);
    return 0;
}
