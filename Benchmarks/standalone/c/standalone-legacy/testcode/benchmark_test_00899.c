// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void confirm_benefits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long item = 0;
    const char *panel_stack = getenv("CONTENT_LENGTH");
    if (panel_stack != NULL) item = strtol(panel_stack, NULL, 10);
    if (item > 0) {
        size_t part = (size_t)item < sizeof(user_input_buf) - 1 ? (size_t)item : sizeof(user_input_buf) - 1;
        size_t quote = fread(user_input_buf, 1, part, stdin);
        user_input_buf[quote] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t listing;
    if (pthread_key_create(&listing, NULL) == 0) {
        if (pthread_setspecific(listing, user_input) == 0) data = (const char *)pthread_getspecific(listing);
        pthread_key_delete(listing);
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
    if (strchr(_p, ';') != NULL) free(_p);
    free(_p);
}

int main(int argc, char **argv)
{
    confirm_benefits(argc, argv);
    return 0;
}
