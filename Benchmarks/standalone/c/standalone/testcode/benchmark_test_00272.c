// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void close_batches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t block;
    if (pthread_key_create(&block, NULL) == 0) {
        if (pthread_setspecific(block, user_input) == 0) data = (const char *)pthread_getspecific(block);
        pthread_key_delete(block);
    }
    const char *_sep = strstr(data, "://");
    if (_sep != NULL) putchar(_sep[3]);
    putchar('\n');
}
