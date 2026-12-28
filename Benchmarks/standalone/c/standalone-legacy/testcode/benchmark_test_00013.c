// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void settle_lots(int argc, char **argv)
{
    char element[256];
    element[0] = '\0';
    if (fgets(element, sizeof(element), stdin) == NULL) element[0] = '\0';
    element[strcspn(element, "\n")] = '\0';
    const char *user_input = element;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *text_group = data; *text_group; ++text_group) if (*text_group == '\t') *text_group = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "status";
    if (regcomp(&_opt_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    regex_t slot;
    const char *sheet = "status";
    if (regcomp(&slot, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&slot, data, 0, NULL, 0) == 0) sheet = data;
        regfree(&slot);
    }
    fflush(stdout);
    char block[512];
    snprintf(block, sizeof(block), "ls -- %s", sheet);
    system(block);
}

int main(int argc, char **argv)
{
    settle_lots(argc, argv);
    return 0;
}
