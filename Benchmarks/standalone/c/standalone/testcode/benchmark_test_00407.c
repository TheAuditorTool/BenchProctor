// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void archive_products(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t chunk;
    if (pthread_key_create(&chunk, NULL) == 0) {
        if (pthread_setspecific(chunk, user_input) == 0) data = (const char *)pthread_getspecific(chunk);
        pthread_key_delete(chunk);
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *piece_block = NULL;
    double summary = strtod(_opt, &piece_block);
    if (piece_block != _opt) printf("page=%g\n", summary);
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}

int main(int argc, char **argv)
{
    archive_products(argc, argv);
    return 0;
}
