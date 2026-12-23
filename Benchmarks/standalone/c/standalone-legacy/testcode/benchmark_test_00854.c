// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void pin_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long slot = 0;
    const char *note_part = getenv("CONTENT_LENGTH");
    if (note_part != NULL) slot = strtol(note_part, NULL, 10);
    if (slot > 0) {
        size_t piece = (size_t)slot < sizeof(user_input_buf) - 1 ? (size_t)slot : sizeof(user_input_buf) - 1;
        size_t subject = fread(user_input_buf, 1, piece, stdin);
        user_input_buf[subject] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t memo;
    if (pthread_key_create(&memo, NULL) == 0) {
        if (pthread_setspecific(memo, user_input) == 0) data = (const char *)pthread_getspecific(memo);
        pthread_key_delete(memo);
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
    strcpy(_dst, data);
    printf("%s\n", _dst);
}
