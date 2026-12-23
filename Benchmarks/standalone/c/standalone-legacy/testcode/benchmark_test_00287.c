// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void suspend_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t draft;
    if (pthread_key_create(&draft, NULL) == 0) {
        if (pthread_setspecific(draft, user_input) == 0) data = (const char *)pthread_getspecific(draft);
        pthread_key_delete(draft);
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("client=%s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[32] = "greeting: ";
    strncat(_dst, data, sizeof(_dst) - strlen(_dst) - 1);
    printf("%s\n", _dst);
}
