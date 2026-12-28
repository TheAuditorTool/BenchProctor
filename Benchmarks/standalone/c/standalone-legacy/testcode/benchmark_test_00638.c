// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct journal_unit { const char *block; };
static const char *resolve_slip(const struct journal_unit *entry_record) { const char *element = entry_record->block; while (*element == ' ') element++; return element; }

void update_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct journal_unit slot = { user_input };
    const char *data = resolve_slip(&slot);
    regex_t sheet;
    const char *detail_tile = "config";
    if (regcomp(&sheet, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sheet, data, 0, NULL, 0) == 0) detail_tile = data;
        regfree(&sheet);
    }
    fflush(stdout);
    char phrase[512];
    snprintf(phrase, sizeof(phrase), "getent passwd -- %s", detail_tile);
    execl("/bin/sh", "sh", "-c", phrase, (char *)NULL);
}

int main(int argc, char **argv)
{
    update_menus(argc, argv);
    return 0;
}
