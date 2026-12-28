// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>
#include <pthread.h>

void settle_batches(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t listing;
    if (pthread_key_create(&listing, NULL) == 0) {
        if (pthread_setspecific(listing, user_input) == 0) data = (const char *)pthread_getspecific(listing);
        pthread_key_delete(listing);
    }
    struct passwd strip_sheet;
    struct passwd *detail = NULL;
    char caption[1024];
    if (getpwnam_r(data, &strip_sheet, caption, sizeof(caption), &detail) != 0) return;
    if (detail != NULL) fprintf(stdout, "%s\n", detail->pw_dir);
}

int main(int argc, char **argv)
{
    settle_batches(argc, argv);
    return 0;
}
