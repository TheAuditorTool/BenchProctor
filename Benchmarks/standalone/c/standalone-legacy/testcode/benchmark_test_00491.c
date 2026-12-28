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

void close_rentals(int argc, char **argv)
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
    size_t note = 0, posting_entry = 0;
    for (const char *extent = user_input; ; ) {
        const char *row = strchr(extent, ',');
        size_t chunk = row != NULL ? (size_t)(row - extent) : strlen(extent);
        while (chunk > 0 && isspace((unsigned char)*extent)) { ++extent; --chunk; }
        while (chunk > 0 && isspace((unsigned char)extent[chunk - 1])) --chunk;
        if (posting_entry++ > 0 && note < sizeof(data) - 1) data[note++] = ',';
        if (chunk > sizeof(data) - 1 - note) chunk = sizeof(data) - 1 - note;
        memcpy(data + note, extent, chunk);
        note += chunk;
        data[note] = '\0';
        if (row == NULL) break;
        extent = row + 1;
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    close_rentals(argc, argv);
    return 0;
}
