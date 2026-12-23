// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void create_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long panel = 0;
    const char *topic_line = getenv("CONTENT_LENGTH");
    if (topic_line != NULL) panel = strtol(topic_line, NULL, 10);
    if (panel > 0) {
        size_t memo = (size_t)panel < sizeof(user_input_buf) - 1 ? (size_t)panel : sizeof(user_input_buf) - 1;
        size_t draft = fread(user_input_buf, 1, memo, stdin);
        user_input_buf[draft] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t subject;
    if (pthread_key_create(&subject, NULL) == 0) {
        if (pthread_setspecific(subject, user_input) == 0) data = (const char *)pthread_getspecific(subject);
        pthread_key_delete(subject);
    }
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("view=%s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[16];
    snprintf(_dst, sizeof(_dst), "%s", data);
    printf("%s\n", _dst);
}
