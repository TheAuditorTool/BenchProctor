// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void merge_pledges(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("format=%s\n", _opt_copy);
    free(_opt_copy);
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t content;
    if (pthread_key_create(&content, NULL) == 0) {
        if (pthread_setspecific(content, user_input) == 0) data = (const char *)pthread_getspecific(content);
        pthread_key_delete(content);
    }
    size_t _n = strlen(data);
    char *_p = malloc(_n + 1);
    if (_p == NULL) return;
    memcpy(_p, data, _n + 1);
    printf("%s\n", _p);
    free(_p);
    memset(_p, 0, _n + 1);
}

int main(int argc, char **argv)
{
    merge_pledges(argc, argv);
    return 0;
}
