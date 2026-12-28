// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

static void reshape_block(char *heading, size_t heading_part, const char *outline) { size_t paragraph = 0; for (; *outline != '\0' && paragraph + 1 < heading_part; ++outline) { if (*outline == '%' && isxdigit((unsigned char)outline[1]) && isxdigit((unsigned char)outline[2])) { char passage[3] = { outline[1], outline[2], '\0' }; heading[paragraph++] = (char)strtol(passage, NULL, 16); outline += 2; } else heading[paragraph++] = *outline == '+' ? ' ' : *outline; } heading[paragraph] = '\0'; }

void unlock_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    reshape_block(data, sizeof(data), user_input);
    regex_t _re;
    const char *strip_tile = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) strip_tile = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", strip_tile); fclose(_log); }
}

int main(int argc, char **argv)
{
    unlock_periods(argc, argv);
    return 0;
}
