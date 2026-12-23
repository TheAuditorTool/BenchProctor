// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void rank_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing listing %s\n", _opt_text);
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t section;
    if (pthread_key_create(&section, NULL) == 0) {
        if (pthread_setspecific(section, user_input) == 0) data = (const char *)pthread_getspecific(section);
        pthread_key_delete(section);
    }
    char _name[16] = "";
    if (strlen(data) < sizeof(_name) && sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}
