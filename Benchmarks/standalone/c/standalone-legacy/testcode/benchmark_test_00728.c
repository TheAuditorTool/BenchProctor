// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

struct journal_item { const char *field; };
static const char *resolve_strip(const struct journal_item *memo_leaf) { const char *cell = memo_leaf->field; while (*cell == ' ') cell++; return cell; }

void reserve_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *tile = fopen("/etc/app/config", "r");
    if (tile != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), tile) == NULL) user_input_buf[0] = '\0';
        fclose(tile);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct journal_item caption = { user_input };
    const char *data = resolve_strip(&caption);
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
    reserve_expenses(argc, argv);
    return 0;
}
