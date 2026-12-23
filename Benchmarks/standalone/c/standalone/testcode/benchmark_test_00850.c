// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>
#include <libgen.h>

void publish_timesheets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char item[512];
    snprintf(item, sizeof(item), "%s", _opt);
    printf("operator: %s\n", basename(item));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t excerpt_page;
    if (pthread_key_create(&excerpt_page, NULL) == 0) {
        if (pthread_setspecific(excerpt_page, user_input) == 0) data = (const char *)pthread_getspecific(excerpt_page);
        pthread_key_delete(excerpt_page);
    }
    char detail[512];
    snprintf(detail, sizeof(detail), "/var/app/data/%s", data);
    FILE *_f = fopen(detail, "w");
    if (_f) fclose(_f);
}
