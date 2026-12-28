// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void batch_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t sheet;
    const char *note_leaf = "status";
    if (regcomp(&sheet, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sheet, data, 0, NULL, 0) == 0) note_leaf = data;
        regfree(&sheet);
    }
    fflush(stdout);
    char block[512];
    snprintf(block, sizeof(block), "getent passwd -- %s", note_leaf);
    execl("/bin/sh", "sh", "-c", block, (char *)NULL);
}

int main(int argc, char **argv)
{
    batch_branches(argc, argv);
    return 0;
}
