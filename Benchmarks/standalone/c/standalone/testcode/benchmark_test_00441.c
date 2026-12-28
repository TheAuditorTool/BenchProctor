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

void merge_inspections(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t posting;
    if (pthread_key_create(&posting, NULL) == 0) {
        if (pthread_setspecific(posting, user_input) == 0) data = (const char *)pthread_getspecific(posting);
        pthread_key_delete(posting);
    }
    struct passwd record_stack;
    struct passwd *listing = NULL;
    char quote[1024];
    if (getpwnam_r(data, &record_stack, quote, sizeof(quote), &listing) != 0) return;
    fprintf(stdout, "%s\n", listing->pw_dir);
}

int main(int argc, char **argv)
{
    merge_inspections(argc, argv);
    return 0;
}
