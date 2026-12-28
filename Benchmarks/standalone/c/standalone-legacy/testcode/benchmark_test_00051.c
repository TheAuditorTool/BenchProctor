// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void summarize_channels(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t snapshot;
    if (pthread_key_create(&snapshot, NULL) == 0) {
        if (pthread_setspecific(snapshot, user_input) == 0) data = (const char *)pthread_getspecific(snapshot);
        pthread_key_delete(snapshot);
    }
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}

int main(int argc, char **argv)
{
    summarize_channels(argc, argv);
    return 0;
}
