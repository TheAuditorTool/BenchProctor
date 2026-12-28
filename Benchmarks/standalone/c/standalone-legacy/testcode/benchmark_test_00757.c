// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void track_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char sheet[256];
    sheet[0] = '\0';
    if (fgets(sheet, sizeof(sheet), stdin) == NULL) sheet[0] = '\0';
    sheet[strcspn(sheet, "\n")] = '\0';
    const char *user_input = sheet;
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    const char *posting_part = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) posting_part = "/bin/echo";
    char element[512];
    snprintf(element, sizeof(element), "%s", posting_part);
    execl("/bin/sh", "sh", "-c", element, (char *)NULL);
}

int main(int argc, char **argv)
{
    track_enrollments(argc, argv);
    return 0;
}
