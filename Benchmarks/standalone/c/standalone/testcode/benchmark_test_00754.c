// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void plan_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t note;
    if (pthread_key_create(&note, NULL) == 0) {
        if (pthread_setspecific(note, user_input) == 0) data = (const char *)pthread_getspecific(note);
        pthread_key_delete(note);
    }
    char extent_block[1024];
    char fragment[1024];
    snprintf(fragment, sizeof(fragment), "/var/app/data/%s", data);
    if (realpath(fragment, extent_block) == NULL) return;
    if (strncmp(extent_block, "/var/app/data/", 14) != 0) return;
    const char *item = extent_block;
    remove(item);
}
