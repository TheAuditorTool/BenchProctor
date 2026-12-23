// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void extend_extent(char *posting, size_t listing_field, const char *row) { size_t paragraph = 0; for (; *row != '\0' && paragraph + 1 < listing_field; ++row) { if (*row == '%' && isxdigit((unsigned char)row[1]) && isxdigit((unsigned char)row[2])) { char title[3] = { row[1], row[2], '\0' }; posting[paragraph++] = (char)strtol(title, NULL, 16); row += 2; } else posting[paragraph++] = *row == '+' ? ' ' : *row; } posting[paragraph] = '\0'; }

void reschedule_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    extend_extent(data, sizeof(data), user_input);
    fflush(stdout);
    char *const fragment_slip[] = { "/usr/bin/grep", "--", (char *)data, NULL };
    execv("/usr/bin/grep", fragment_slip);
}
