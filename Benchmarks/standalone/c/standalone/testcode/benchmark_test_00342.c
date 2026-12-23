// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void duplicate_listings(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char passage[512];
    snprintf(passage, sizeof(passage), "%s", _opt);
    printf("locale=%s\n", basename(passage));
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char section_batch[512];
    snprintf(section_batch, sizeof(section_batch), "/var/app/data/%s", data);
    remove(section_batch);
}
