// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <pthread.h>
#include <libgen.h>

void approve_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char fragment[512];
    snprintf(fragment, sizeof(fragment), "%s", _opt);
    printf("operator: %s\n", basename(fragment));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t item_batch;
    if (pthread_key_create(&item_batch, NULL) == 0) {
        if (pthread_setspecific(item_batch, user_input) == 0) data = (const char *)pthread_getspecific(item_batch);
        pthread_key_delete(item_batch);
    }
    regex_t passage;
    const char *note = "config";
    if (regcomp(&passage, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&passage, data, 0, NULL, 0) == 0) note = data;
        regfree(&passage);
    }
    char posting[512];
    snprintf(posting, sizeof(posting), "/var/app/data/%s", note);
    FILE *_f = fopen(posting, "w");
    if (_f) fclose(_f);
}
