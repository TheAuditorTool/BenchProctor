// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void archive_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    regex_t _re;
    const char *paragraph = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, user_input, 0, NULL, 0) == 0) paragraph = user_input;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", paragraph); fclose(_log); }
}

int main(int argc, char **argv)
{
    archive_enrollments(argc, argv);
    return 0;
}
