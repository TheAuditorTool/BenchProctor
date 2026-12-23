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

void activate_registrations(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t passage;
    if (pthread_key_create(&passage, NULL) == 0) {
        if (pthread_setspecific(passage, user_input) == 0) data = (const char *)pthread_getspecific(passage);
        pthread_key_delete(passage);
    }
    regex_t _re;
    const char *paragraph_item = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) paragraph_item = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", paragraph_item); fclose(_log); }
}
