// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

void close_wishlists(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    struct passwd caption;
    struct passwd *field_piece = NULL;
    char listing[1024];
    if (getpwnam_r(data, &caption, listing, sizeof(listing), &field_piece) != 0) return;
    fprintf(stdout, "%s\n", field_piece->pw_dir);
}

int main(int argc, char **argv)
{
    close_wishlists(argc, argv);
    return 0;
}
