// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void hold_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t memo;
    if (pthread_key_create(&memo, NULL) == 0) {
        if (pthread_setspecific(memo, user_input) == 0) data = (const char *)pthread_getspecific(memo);
        pthread_key_delete(memo);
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
    strcat(_dst, data);
    printf("%s\n", _dst);
}
