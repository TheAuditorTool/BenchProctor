// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void tally_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long part = 0;
    const char *sample_tile = getenv("CONTENT_LENGTH");
    if (sample_tile != NULL) part = strtol(sample_tile, NULL, 10);
    if (part > 0) {
        size_t row = (size_t)part < sizeof(user_input_buf) - 1 ? (size_t)part : sizeof(user_input_buf) - 1;
        size_t detail = fread(user_input_buf, 1, row, stdin);
        user_input_buf[detail] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t _re;
    const char *section_leaf = "status";
    if (regcomp(&_re, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) section_leaf = data;
        regfree(&_re);
    }
    fflush(stdout);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "getent passwd -- %s", section_leaf);
    execl("/bin/sh", "sh", "-c", excerpt, (char *)NULL);
}

int main(int argc, char **argv)
{
    tally_courses(argc, argv);
    return 0;
}
