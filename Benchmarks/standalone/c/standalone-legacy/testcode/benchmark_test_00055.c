// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void notify_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long part = 0;
    const char *sentence_stack = getenv("CONTENT_LENGTH");
    if (sentence_stack != NULL) part = strtol(sentence_stack, NULL, 10);
    if (part > 0) {
        size_t quote = (size_t)part < sizeof(user_input_buf) - 1 ? (size_t)part : sizeof(user_input_buf) - 1;
        size_t item = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[item] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t tile_item;
    if (pthread_key_create(&tile_item, NULL) == 0) {
        if (pthread_setspecific(tile_item, user_input) == 0) data = (const char *)pthread_getspecific(tile_item);
        pthread_key_delete(tile_item);
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("client=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) { free(_p); return; }
    free(_p);
}

int main(int argc, char **argv)
{
    notify_accounts(argc, argv);
    return 0;
}
