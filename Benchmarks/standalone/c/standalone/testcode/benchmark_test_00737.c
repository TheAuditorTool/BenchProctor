// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>

void confirm_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", user_input);
    char phrase[1024];
    snprintf(phrase, sizeof(phrase), "/var/app/data/%s", basename(_bn_copy));
    const char *sample_panel = phrase;
    rename("/var/app/staging/upload.part", sample_panel);
}

int main(int argc, char **argv)
{
    confirm_menus(argc, argv);
    return 0;
}
