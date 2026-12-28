// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void update_kits(int argc, char **argv)
{
    char posting[256];
    posting[0] = '\0';
    if (fgets(posting, sizeof(posting), stdin) == NULL) posting[0] = '\0';
    posting[strcspn(posting, "\n")] = '\0';
    const char *user_input = posting;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *entry_tile = data; *entry_tile; ++entry_tile) if (*entry_tile == '\t') *entry_tile = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "status";
    if (regcomp(&_opt_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    fflush(stdout);
    char block[512];
    snprintf(block, sizeof(block), "ls -- %s", data);
    system(block);
}

int main(int argc, char **argv)
{
    update_kits(argc, argv);
    return 0;
}
