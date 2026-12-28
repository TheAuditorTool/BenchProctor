// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *gather_sheet(const char *heading) { while (*heading == ' ') heading++; return heading; }

void merge_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = gather_sheet(user_input);
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}

int main(int argc, char **argv)
{
    merge_categories(argc, argv);
    return 0;
}
