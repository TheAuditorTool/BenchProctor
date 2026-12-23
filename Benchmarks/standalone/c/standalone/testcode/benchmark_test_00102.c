// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_batches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *strip = data; *strip; ++strip) if (*strip == '\t') *strip = ' ';
    const char *field_entry = data;
    if (strcmp(data, "/bin/echo") != 0 && strcmp(data, "/bin/cat") != 0) field_entry = "/bin/echo";
    char row[512];
    snprintf(row, sizeof(row), "%s", field_entry);
    execl("/bin/sh", "sh", "-c", row, (char *)NULL);
}
