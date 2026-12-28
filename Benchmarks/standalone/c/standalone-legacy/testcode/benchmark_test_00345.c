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

void suspend_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t title;
    if (pthread_key_create(&title, NULL) == 0) {
        if (pthread_setspecific(title, user_input) == 0) data = (const char *)pthread_getspecific(title);
        pthread_key_delete(title);
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("showing region %s\n", _opt_text);
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    if (strlen(data) < sizeof(_prof->name)) strcpy(_prof->name, data);
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}

int main(int argc, char **argv)
{
    suspend_forecasts(argc, argv);
    return 0;
}
