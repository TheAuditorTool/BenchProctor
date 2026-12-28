// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void suspend_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    fflush(stdout);
    char *const block[] = { "/bin/echo", (char *)data, NULL };
    execv("/bin/echo", block);
}

int main(int argc, char **argv)
{
    suspend_shifts(argc, argv);
    return 0;
}
