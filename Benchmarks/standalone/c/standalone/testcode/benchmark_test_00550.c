// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void merge_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t passage;
    if (pthread_key_create(&passage, NULL) == 0) {
        if (pthread_setspecific(passage, user_input) == 0) data = (const char *)pthread_getspecific(passage);
        pthread_key_delete(passage);
    }
    char listing_record[512];
    snprintf(listing_record, sizeof(listing_record), "/var/app/data/%s", data);
    remove(listing_record);
}
