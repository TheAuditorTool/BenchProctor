// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void transfer_purchases(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char posting[512];
    snprintf(posting, sizeof(posting), "%s", _opt);
    printf("locale=%s\n", basename(posting));
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char text_lot[1024];
    snprintf(text_lot, sizeof(text_lot), "/var/app/data/%s", basename(_bn_copy));
    const char *record = text_lot;
    remove(record);
}
