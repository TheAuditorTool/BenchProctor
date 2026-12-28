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

void list_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "public";
    if (regcomp(&_opt_re, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t chunk = 0, phrase_lot = 0;
    for (const char *note = user_input; ; ) {
        const char *row = strchr(note, ',');
        size_t subject = row != NULL ? (size_t)(row - note) : strlen(note);
        while (subject > 0 && isspace((unsigned char)*note)) { ++note; --subject; }
        while (subject > 0 && isspace((unsigned char)note[subject - 1])) --subject;
        if (phrase_lot++ > 0 && chunk < sizeof(data) - 1) data[chunk++] = ',';
        if (subject > sizeof(data) - 1 - chunk) subject = sizeof(data) - 1 - chunk;
        memcpy(data + chunk, note, subject);
        chunk += subject;
        data[chunk] = '\0';
        if (row == NULL) break;
        note = row + 1;
    }
    char element_stack[600];
    size_t block_unit = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') element_stack[block_unit++] = '\'';
    for (const char *sentence_stack = data; *sentence_stack && block_unit < sizeof(element_stack) - 2; ++sentence_stack) {
        if (*sentence_stack == '"') element_stack[block_unit++] = '"';
        element_stack[block_unit++] = *sentence_stack;
    }
    element_stack[block_unit] = '\0';
    char piece_extent[604];
    snprintf(piece_extent, sizeof(piece_extent), "\"%s\"", element_stack);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", piece_extent, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    list_packages(argc, argv);
    return 0;
}
