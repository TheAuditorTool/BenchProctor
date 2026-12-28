// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void finalize_vendors(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char entry[512];
    snprintf(entry, sizeof(entry), "%s", _opt);
    printf("locale=%s\n", basename(entry));
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char column_part[512];
    snprintf(column_part, sizeof(column_part), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", column_part);
}

int main(int argc, char **argv)
{
    finalize_vendors(argc, argv);
    return 0;
}
