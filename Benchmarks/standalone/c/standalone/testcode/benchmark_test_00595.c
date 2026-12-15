// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void notify_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *arg = user_input;
    if (strcmp(user_input, "/bin/echo") != 0 && strcmp(user_input, "/bin/cat") != 0) arg = "/bin/echo";
    FILE *_p = popen(arg, "r");
    if (_p) pclose(_p);
}
