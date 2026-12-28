// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void lock_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char heading[256];
    heading[0] = '\0';
    long phrase_tile = 0;
    const char *paragraph = getenv("CONTENT_LENGTH");
    if (paragraph != NULL) phrase_tile = strtol(paragraph, NULL, 10);
    if (phrase_tile > 0) {
        size_t passage = (size_t)phrase_tile < sizeof(heading) - 1 ? (size_t)phrase_tile : sizeof(heading) - 1;
        size_t phrase = fread(heading, 1, passage, stdin);
        heading[phrase] = '\0';
    }
    const char *user_input = heading;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    regex_t _re;
    const char *panel_item = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) panel_item = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", panel_item); fclose(_log); }
}

int main(int argc, char **argv)
{
    lock_payments(argc, argv);
    return 0;
}
