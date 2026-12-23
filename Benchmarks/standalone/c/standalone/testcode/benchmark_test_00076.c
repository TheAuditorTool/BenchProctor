// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void reopen_assets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t chunk;
    if (pthread_key_create(&chunk, NULL) == 0) {
        if (pthread_setspecific(chunk, user_input) == 0) data = (const char *)pthread_getspecific(chunk);
        pthread_key_delete(chunk);
    }
    char _dst[32];
    snprintf(_dst, sizeof(_dst), "user=%s", data);
    puts(_dst);
}
