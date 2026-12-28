// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <regex.h>
#include <ctype.h>
#include <libgen.h>

static void derive_unit(char *panel, size_t draft_strip, const char *phrase) { size_t page = 0; for (; *phrase != '\0' && page + 1 < draft_strip; ++phrase) { if (*phrase == '%' && isxdigit((unsigned char)phrase[1]) && isxdigit((unsigned char)phrase[2])) { char record[3] = { phrase[1], phrase[2], '\0' }; panel[page++] = (char)strtol(record, NULL, 16); phrase += 2; } else panel[page++] = *phrase == '+' ? ' ' : *phrase; } panel[page] = '\0'; }

void finalize_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char row_field[512];
    snprintf(row_field, sizeof(row_field), "%s", _opt);
    printf("showing client %s\n", basename(row_field));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    derive_unit(data, sizeof(data), user_input);
    regex_t note_piece;
    const char *note_extent = "config";
    if (regcomp(&note_piece, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&note_piece, data, 0, NULL, 0) == 0) note_extent = data;
        regfree(&note_piece);
    }
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, note_extent, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) fwrite(_chunk, 1, (size_t)_nread, stdout);
        close(_sfd);
    }
    close(_datadir);
}

int main(int argc, char **argv)
{
    finalize_shipments(argc, argv);
    return 0;
}
