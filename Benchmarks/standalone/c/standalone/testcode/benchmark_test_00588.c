// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

void activate_enrollments(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    struct passwd posting;
    struct passwd *draft_card = NULL;
    char listing[1024];
    if (getpwnam_r(data, &posting, listing, sizeof(listing), &draft_card) != 0) return;
    if (draft_card == NULL) return;
    fprintf(stdout, "%s\n", draft_card->pw_dir);
}

int main(int argc, char **argv)
{
    activate_enrollments(argc, argv);
    return 0;
}
