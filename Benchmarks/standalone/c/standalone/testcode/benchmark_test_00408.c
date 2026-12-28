// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void activate_warehouses(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t summary;
    if (pthread_key_create(&summary, NULL) == 0) {
        if (pthread_setspecific(summary, user_input) == 0) data = (const char *)pthread_getspecific(summary);
        pthread_key_delete(summary);
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing view %s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[16];
    snprintf(_dst, sizeof(_dst), "%s", data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    activate_warehouses(argc, argv);
    return 0;
}
