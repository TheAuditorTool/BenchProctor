// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void assign_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    const char *paragraph = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) paragraph = "/usr/bin/less";
    printf("showing pager %s\n", paragraph);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    fflush(stdout);
    char piece_page[512];
    snprintf(piece_page, sizeof(piece_page), "ls -- %s", data);
    system(piece_page);
}
