// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t _re;
    const char *fragment = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) fragment = data;
        regfree(&_re);
    }
    fflush(stdout);
    char caption_card[512];
    snprintf(caption_card, sizeof(caption_card), "grep -- %s /var/log/app.log", fragment);
    FILE *detail = popen(caption_card, "r");
    if (detail) pclose(detail);
}

int main(int argc, char **argv)
{
    hold_lessons(argc, argv);
    return 0;
}
