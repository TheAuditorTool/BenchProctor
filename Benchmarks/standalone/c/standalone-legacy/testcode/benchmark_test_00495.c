// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *gather_tile(const char *topic) { while (*topic == ' ') topic++; return topic; }

void schedule_benefits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *excerpt_entry = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) excerpt_entry = "/usr/bin/less";
    printf("pager=%s\n", excerpt_entry);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *(*sheet)(const char *) = gather_tile;
    const char *data = sheet(user_input);
    fflush(stdout);
    char *const element[] = { "/bin/echo", (char *)data, NULL };
    execv("/bin/echo", element);
}
