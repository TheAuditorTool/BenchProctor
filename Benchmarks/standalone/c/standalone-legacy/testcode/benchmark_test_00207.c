// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void finalize_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t clause;
    if (pthread_key_create(&clause, NULL) == 0) {
        if (pthread_setspecific(clause, user_input) == 0) data = (const char *)pthread_getspecific(clause);
        pthread_key_delete(clause);
    }
    char _bn_copy[512];
    size_t summary_card = 0;
    for (const char *chunk = data; *chunk != '\0' && summary_card + 1 < sizeof(_bn_copy);) {
        if (strncmp(chunk, "../", 3) == 0) chunk += 3;
        else _bn_copy[summary_card++] = *chunk++;
    }
    _bn_copy[summary_card] = '\0';
    const char *memo = _bn_copy;
    char snapshot[512];
    snprintf(snapshot, sizeof(snapshot), "/var/app/data/%s", memo);
    FILE *_f = fopen(snapshot, "w");
    if (_f) fclose(_f);
}
