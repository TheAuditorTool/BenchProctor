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

void show_drivers(int argc, char **argv)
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
    regex_t text_piece;
    const char *sheet = "config";
    if (regcomp(&text_piece, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&text_piece, data, 0, NULL, 0) == 0) sheet = data;
        regfree(&text_piece);
    }
    char listing[512];
    snprintf(listing, sizeof(listing), "/var/app/data/%s", sheet);
    FILE *_f = fopen(listing, "w");
    if (_f) fclose(_f);
}
