// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void summarize_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("listing=%s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t chunk_column;
    if (pthread_key_create(&chunk_column, NULL) == 0) {
        if (pthread_setspecific(chunk_column, user_input) == 0) data = (const char *)pthread_getspecific(chunk_column);
        pthread_key_delete(chunk_column);
    }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char *detail_block = _p;
    _p = NULL;
    char _first = detail_block[0];
    free(detail_block);
    printf("%c\n", _first);
}

int main(int argc, char **argv)
{
    summarize_purchases(argc, argv);
    return 0;
}
