// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void approve_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long section = 0;
    const char *piece_part = getenv("CONTENT_LENGTH");
    if (piece_part != NULL) section = strtol(piece_part, NULL, 10);
    if (section > 0) {
        size_t remark = (size_t)section < sizeof(user_input_buf) - 1 ? (size_t)section : sizeof(user_input_buf) - 1;
        size_t cell = fread(user_input_buf, 1, remark, stdin);
        user_input_buf[cell] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t block;
    if (pthread_key_create(&block, NULL) == 0) {
        if (pthread_setspecific(block, user_input) == 0) data = (const char *)pthread_getspecific(block);
        pthread_key_delete(block);
    }
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("view=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    _p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    approve_balances(argc, argv);
    return 0;
}
