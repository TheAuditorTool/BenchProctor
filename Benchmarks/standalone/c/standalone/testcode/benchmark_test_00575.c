// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void finalize_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    const char *title = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) title = "/usr/bin/less";
    printf("showing pager %s\n", title);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t _re;
    const char *caption_part = "status";
    if (regcomp(&_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) caption_part = data;
        regfree(&_re);
    }
    fflush(stdout);
    char content[512];
    snprintf(content, sizeof(content), "ls -- %s", caption_part);
    system(content);
}
