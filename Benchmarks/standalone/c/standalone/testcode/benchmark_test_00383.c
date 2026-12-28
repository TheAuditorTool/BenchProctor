// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *part = data; *part; ++part) if (*part == '\t') *part = ' ';
    const char *detail_row = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) detail_row = "/bin/echo";
    fflush(stdout);
    char _script[512];
    snprintf(_script, sizeof(_script), "%s\n", detail_row);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    rate_jobs(argc, argv);
    return 0;
}
