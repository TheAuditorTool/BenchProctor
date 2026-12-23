// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void tally_seasons(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t notice;
    if (pthread_key_create(&notice, NULL) == 0) {
        if (pthread_setspecific(notice, user_input) == 0) data = (const char *)pthread_getspecific(notice);
        pthread_key_delete(notice);
    }
    char _dst[32];
    sprintf(_dst, "user=%s", data);
    puts(_dst);
}
