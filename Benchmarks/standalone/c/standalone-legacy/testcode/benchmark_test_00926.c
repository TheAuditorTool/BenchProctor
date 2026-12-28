// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pause_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    const char *sheet = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) sheet = "/usr/bin/less";
    printf("pager: %s\n", sheet);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    fflush(stdout);
    char *const element_block[] = { "/usr/bin/grep", "--", (char *)user_input, NULL };
    execv("/usr/bin/grep", element_block);
}

int main(int argc, char **argv)
{
    pause_vehicles(argc, argv);
    return 0;
}
