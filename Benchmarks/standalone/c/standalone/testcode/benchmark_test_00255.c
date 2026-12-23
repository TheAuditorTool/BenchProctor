// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void archive_packages(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t part;
    if (pthread_key_create(&part, NULL) == 0) {
        if (pthread_setspecific(part, user_input) == 0) data = (const char *)pthread_getspecific(part);
        pthread_key_delete(part);
    }
    const char *_sep = strstr(data, "://");
    putchar(_sep[3]);
    putchar('\n');
}
