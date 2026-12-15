// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void assign_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    char _msg[256];
    char _fmt[512];
    size_t _o = 0;
    for (const char *_c = data; *_c != '\0' && _o + 2 < sizeof(_fmt); ++_c) { if (*_c == '%') _fmt[_o++] = '%'; _fmt[_o++] = *_c; }
    _fmt[_o] = '\0';
    snprintf(_msg, sizeof(_msg), _fmt);
    puts(_msg);
}
