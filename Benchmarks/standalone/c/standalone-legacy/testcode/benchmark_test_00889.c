// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct ledger_slip { const char *sheet; };
static const char *present_strip(const struct ledger_slip *content_sheet) { const char *element = content_sheet->sheet; while (*element == ' ') element++; return element; }

void transfer_promotions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct ledger_slip phrase = { user_input };
    const char *data = present_strip(&phrase);
    regex_t heading_row;
    const char *page_part = "config";
    if (regcomp(&heading_row, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&heading_row, data, 0, NULL, 0) == 0) page_part = data;
        regfree(&heading_row);
    }
    fflush(stdout);
    char fragment_extent[512];
    snprintf(fragment_extent, sizeof(fragment_extent), "getent passwd -- %s", page_part);
    execl("/bin/sh", "sh", "-c", fragment_extent, (char *)NULL);
}

int main(int argc, char **argv)
{
    transfer_promotions(argc, argv);
    return 0;
}
