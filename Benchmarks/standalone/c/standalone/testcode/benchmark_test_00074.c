// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>
#include <libgen.h>

static void restate_strip(char *record, size_t heading_page, const char *snapshot) { size_t sheet = 0; for (; *snapshot != '\0' && sheet + 1 < heading_page; ++snapshot) { if (*snapshot == '%' && isxdigit((unsigned char)snapshot[1]) && isxdigit((unsigned char)snapshot[2])) { char page[3] = { snapshot[1], snapshot[2], '\0' }; record[sheet++] = (char)strtol(page, NULL, 16); snapshot += 2; } else record[sheet++] = *snapshot == '+' ? ' ' : *snapshot; } record[sheet] = '\0'; }

void hold_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char detail_entry[512];
    snprintf(detail_entry, sizeof(detail_entry), "%s", _opt);
    printf("showing client %s\n", basename(detail_entry));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    restate_strip(data, sizeof(data), user_input);
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, data, O_RDONLY);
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
    hold_pledges(argc, argv);
    return 0;
}
