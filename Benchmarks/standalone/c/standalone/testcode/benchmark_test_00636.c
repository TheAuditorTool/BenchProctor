// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void cancel_partners(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("format=%s\n", _opt_copy);
    free(_opt_copy);
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t detail;
    if (pthread_key_create(&detail, NULL) == 0) {
        if (pthread_setspecific(detail, user_input) == 0) data = (const char *)pthread_getspecific(detail);
        pthread_key_delete(detail);
    }
    size_t _n = strlen(data);
    char *_p = malloc(_n + 1);
    if (_p == NULL) return;
    memcpy(_p, data, _n + 1);
    printf("%s\n", _p);
    char *column_extent = _p;
    _p = NULL;
    memset(column_extent, 0, _n + 1);
    free(column_extent);
}

int main(int argc, char **argv)
{
    cancel_partners(argc, argv);
    return 0;
}
