// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void restore_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    const char *slot = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) slot = "/usr/bin/less";
    printf("pager: %s\n", slot);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    fflush(stdout);
    char text_field[512];
    snprintf(text_field, sizeof(text_field), "grep -- %s /var/log/app.log", user_input);
    FILE *posting = popen(text_field, "r");
    if (posting) pclose(posting);
}

int main(int argc, char **argv)
{
    restore_suppliers(argc, argv);
    return 0;
}
