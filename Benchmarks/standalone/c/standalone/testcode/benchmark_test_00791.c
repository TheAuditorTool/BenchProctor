// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *detail = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) detail = "/bin/echo";
    fflush(stdout);
    char remark_unit[512];
    snprintf(remark_unit, sizeof(remark_unit), "%s", detail);
    execl("/bin/sh", "sh", "-c", remark_unit, (char *)NULL);
}

int main(int argc, char **argv)
{
    archive_enrollments(argc, argv);
    return 0;
}
