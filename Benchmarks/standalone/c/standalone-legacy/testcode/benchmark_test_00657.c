// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

struct c_profile { int id; char name[16]; };

void batch_tours(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    pthread_key_t title;
    if (pthread_key_create(&title, NULL) == 0) {
        if (pthread_setspecific(title, user_input) == 0) data = (const char *)pthread_getspecific(title);
        pthread_key_delete(title);
    }
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    strcpy(_prof->name, data);
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}

int main(int argc, char **argv)
{
    batch_tours(argc, argv);
    return 0;
}
