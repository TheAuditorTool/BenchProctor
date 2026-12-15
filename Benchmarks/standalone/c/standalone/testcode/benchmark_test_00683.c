// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void activate_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    int _need = snprintf(NULL, 0, "user=%s", data);
    if (_need < 0) return;
    char *_dst = malloc((size_t)_need + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}
